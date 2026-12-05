import fs from "node:fs/promises";
import path from "node:path";

const dataPath = "data/series-masterlist.json";
const posterDir = "posters";
const data = JSON.parse(await fs.readFile(dataPath, "utf8"));
await fs.mkdir(posterDir, { recursive: true });

const curated = [
  {
    title: "WandaVision",
    year: 2021,
    url: "https://cdn.marvel.com/content/2x/wandavision_poster.jpg",
    source: "Marvel.com official series poster",
    rights: "Official promotional artwork; usage terms still require review"
  },
  {
    title: "The Falcon and the Winter Soldier",
    year: 2021,
    url: "https://cdn.marvel.com/content/2x/fws_digital_payoff_keyart_v1b_lg.webp",
    source: "Marvel.com official key art",
    rights: "Official promotional artwork; usage terms still require review"
  },
  {
    title: "What If…?",
    year: 2021,
    url: "https://lumiere-a.akamaihd.net/v1/images/what_if_s1_digital_keyart_vert_v3_lg_86382cbe.jpeg",
    source: "Disney Press official key art",
    rights: "Official promotional artwork; usage terms still require review"
  }
];

const normalize = value => String(value ?? "")
  .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
  .toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();

const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
const priorSourceRows = [];
try {\n  const priorCsv = await fs.readFile("posters/SOURCES.csv", "utf8");\n  priorSourceRows.push(...priorCsv.trim().split(/\\r?\\n/).slice(1).filter(Boolean));\n} catch {}\nconst sourceRows = [];\nlet added = 0;
let skipped = 0;
let failed = 0;

async function saveImage(entry, url, source, rights) {
  const response = await fetch(url, { headers: { "User-Agent": "MarvelWatchlistPosterImporter/1.0" } });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const type = (response.headers.get("content-type") || "").split(";")[0].toLowerCase();
  if (!type.startsWith("image/")) throw new Error(`Kein Bildinhalt (${type || "unbekannt"})`);
  const ext = type.includes("png") ? "png" : type.includes("webp") ? "webp" : type.includes("gif") ? "gif" : "jpg";
  const bytes = Buffer.from(await response.arrayBuffer());
  if (bytes.length < 5000) throw new Error("Bilddatei unerwartet klein");
  const filename = `${entry.id}.${ext}`;
  await fs.writeFile(path.join(posterDir, filename), bytes);
  entry.poster = `posters/${filename}`;
  delete entry.pilotPoster;
  sourceRows.push({ id: entry.id, title: entry.title, year: entry.year, file: entry.poster, source, source_url: url, rights });
  added++;
}

for (const item of curated) {
  const entry = data.entries.find(e => e.title === item.title && e.year === item.year && !e.poster && !e.pilotPoster);
  if (!entry) continue;
  try {
    await saveImage(entry, item.url, item.source, item.rights);
  } catch (error) {
    console.log(`CURATED FAIL ${item.title}: ${error.message}`);
    failed++;
  }
}

for (const entry of data.entries) {
  if (entry.poster || entry.pilotPoster) { skipped++; continue; }
  try {
    const response = await fetch(`https://api.tvmaze.com/search/shows?q=${encodeURIComponent(entry.title)}`, {
      headers: { "User-Agent": "MarvelWatchlistPosterImporter/1.0" }
    });
    if (!response.ok) throw new Error(`TVmaze HTTP ${response.status}`);
    const results = await response.json();
    const matches = results
      .map(x => x.show)
      .filter(show => normalize(show.name) === normalize(entry.title) && show.image && (show.image.original || show.image.medium))
      .map(show => ({ show, year: show.premiered ? Number(show.premiered.slice(0, 4)) : null }))
      .filter(x => x.year === entry.year || x.year === entry.year - 1 || x.year === entry.year + 1)
      .sort((a, b) => Math.abs(a.year - entry.year) - Math.abs(b.year - entry.year));
    if (matches.length) {
      const show = matches[0].show;
      const imageUrl = show.image.original || show.image.medium;
      await saveImage(entry, imageUrl, `TVmaze show record: ${show.name}`, "Copyright/licence not confirmed; source retained for review");
    } else {
      const query = `"${entry.title}" ${entry.year} Marvel television series`;
      const wikiUrl = "https://en.wikipedia.org/w/api.php?action=query&generator=search&gsrnamespace=0&gsrlimit=6&prop=pageimages%7Cextracts&piprop=original&exintro=1&explaintext=1&exsentences=2&format=json&origin=*&gsrsearch=" + encodeURIComponent(query);
      const wikiResponse = await fetch(wikiUrl, { headers: { "User-Agent": "MarvelWatchlistPosterImporter/1.0 (series artwork source matching)" } });
      if (!wikiResponse.ok) throw new Error(`Wikipedia HTTP ${wikiResponse.status}`);
      const wikiData = await wikiResponse.json();
      const pages = Object.values(wikiData.query?.pages || {});
      const target = normalize(entry.title);
      const wikiMatches = pages
        .filter(page => {
          const pageTitle = normalize(page.title);
          const extract = (page.extract || "").toLowerCase();
          const titleMatch = pageTitle === target || pageTitle.startsWith(target + " ") || pageTitle.includes(target);
          const yearMatch = pageTitle.includes(String(entry.year)) || extract.includes(String(entry.year));
          const seriesContext = /marvel|comic|animated television|television series|tv series|superhero/.test(extract + " " + pageTitle);
          return titleMatch && yearMatch && seriesContext && (page.original?.source || page.thumbnail?.source);
        })
        .sort((a, b) => normalize(a.title).length - normalize(b.title).length);
      if (!wikiMatches.length) {
        skipped++;
      } else {
        const page = wikiMatches[0];
        const imageUrl = page.original?.source || page.thumbnail.source;
        await saveImage(entry, imageUrl, `Wikipedia article image: ${page.title}`, "Copyright/licence not confirmed; verify the image file licence on Wikimedia/Wikipedia");
      }
    }
  } catch (error) {
    console.log(`FAIL ${entry.title} (${entry.year}): ${error.message}`);
    failed++;
  }
  await sleep(180);
}

await fs.writeFile(dataPath, JSON.stringify(data, null, 2) + "\n");
const csvEscape = value => '"' + String(value ?? "").replaceAll('"', '""') + '"';
const csv = [
  ["id","title","year","file","source","source_url","rights_note"].map(csvEscape).join(","),
  ...priorSourceRows,\n  ...sourceRows.map(row => [row.id,row.title,row.year,row.file,row.source,row.source_url,row.rights].map(csvEscape).join(","))
].join("\n") + "\n";
await fs.writeFile("posters/SOURCES.csv", csv);
console.log(`FERTIG: ${added} Bilder lokal gespeichert; ${skipped} Einträge ohne passendes Bild bzw. bereits versorgt; ${failed} Fehler.`);
