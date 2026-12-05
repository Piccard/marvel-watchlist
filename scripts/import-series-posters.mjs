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
  },
  {
    title: "The Marvel Super Heroes", year: 1966,
    url: "https://m.media-amazon.com/images/M/MV5BMzlmMDUyOTAtZmY4Yy00N2NhLTgxN2ItMzhiMjA0OTczMDY2XkEyXkFqcGc%40._V1_FMjpg_UX1000_.jpg",
    source: "IMDb/ Amazon poster image",
    rights: "Copyright/licence not confirmed; source retained for review"
  },
  {
    title: "Spidey Super Stories", year: 1974,
    url: "https://images.justwatch.com/poster/257757853/s718/spidey-super-stories.jpg",
    source: "JustWatch series poster",
    rights: "Copyright/licence not confirmed; source retained for review"
  },
  {
    title: "Spider-Man (Toei)", year: 1978,
    url: "https://images.justwatch.com/poster/267043610/s718/japanese-spiderman.jpg",
    source: "JustWatch Japanese Spider-Man poster",
    rights: "Copyright/licence not confirmed; source retained for review"
  },
  {
    title: "Spider-Man: The Animated Series", year: 1994,
    url: "https://artworks.thetvdb.com/banners/v4/series/73750/posters/64b9ae47002a5.jpg",
    source: "TheTVDB series poster",
    rights: "Copyright/licence not confirmed; source retained for review"
  },
  {
    title: "Night Man", year: 1997,
    url: "https://image.tmdb.org/t/p/original/d5rE9WSSsRTuvfjRb9dOpnIMAOJ.jpg",
    source: "TMDB series poster",
    rights: "Copyright/licence not confirmed; source retained for review"
  },
  {
    title: "Spider-Man: The New Animated Series", year: 2003,
    url: "https://image.tmdb.org/t/p/original/8jLRJnMcSwIZOm1lKBU4pV6zM2M.jpg",
    source: "TMDB series poster",
    rights: "Copyright/licence not confirmed; source retained for review"
  },
  {
    title: "Marvel Anime: Iron Man", year: 2010,
    url: "https://m.media-amazon.com/images/M/MV5BYjVjZTA1MDktN2UzYi00M2JjLWI4MGItYjFhYjFmNzI4MzAwXkEyXkFqcGc%40._V1_.jpg",
    source: "IMDb / Amazon series poster",
    rights: "Copyright/licence not confirmed; source retained for review"
  },
  {
    title: "Marvel Anime: Blade", year: 2011,
    url: "https://image.tmdb.org/t/p/original/xRowPbnDmzJnaqSolUpHUTlqhDx.jpg",
    source: "TMDB series poster",
    rights: "Copyright/licence not confirmed; source retained for review"
  },
  {
    title: "Agents of S.H.I.E.L.D.", year: 2013,
    url: "https://tvstock.net/sites/default/files/poster-agents-of-shield-season-1.jpg",
    source: "TVstock series poster",
    rights: "Copyright/licence not confirmed; source retained for review"
  },
  {
    title: "Daredevil", year: 2015,
    url: "https://1.bp.blogspot.com/-rjrfkxxn-zI/XSl5b5zXJjI/AAAAAAAAARU/R6Ko-NbakhcWmcahml1_6xy0caEg-ok0wCEwYBhgL/s1600/daredevil_lob_crd_02.jpg",
    source: "Marvel/Netflix key art via image archive",
    rights: "Copyright/licence not confirmed; source retained for review"
  },
  {
    title: "Jessica Jones", year: 2015,
    url: "https://imgix.bustle.com/rehost/2016/9/13/51dd0441-c4cd-4f6f-95bb-5b438e4369c1.jpg",
    source: "Bustle series poster image",
    rights: "Copyright/licence not confirmed; source retained for review"
  },
  {
    title: "The Punisher", year: 2017,
    url: "https://pics.filmaffinity.com/The_Punisher_TV_Series-657264989-large.jpg",
    source: "FilmAffinity series poster",
    rights: "Copyright/licence not confirmed; source retained for review"
  }
];


const normalize = value => String(value ?? "")
  .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
  .toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();

const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
const priorSourceRows = [];
try {
  const priorCsv = await fs.readFile("posters/SOURCES.csv", "utf8");
  priorSourceRows.push(...priorCsv.trim().split(/\r?\n/).slice(1).filter(Boolean));
} catch {}
const sourceRows = [];
let added = 0;
let skipped = 0;
let failed = 0;

const seasonCurated = [
  { id: "series-agents-of-s-h-i-e-l-d-2013", files: [null, "Agents_of_S.H.I.E.L.D._Season_2_Poster.jpg", "Agents_of_SHIELD_Season_3_Poster.png", "Agents_of_S.H.I.E.L.D._Ghost_Rider.jpg", "Agents_of_SHIELD_Season_5_Poster.jpg", "Agents_of_S.H.I.E.L.D._-_Season_6_-_Poster.jpg", "Agents_of_SHIELD_Poster_S7.jpg"] },
  { id: "series-loki-2021", files: ["Loki_Season_One_Poster.jpg", "Loki_Season_Two_Poster.jpg"] }
];
async function saveSeasonImage(entry, seasonNo, fileTitle) {
  let url = "https://marvelcinematicuniverse.fandom.com/wiki/Special:FilePath/" + encodeURIComponent(fileTitle);
  let response = await fetch(url, { redirect: "follow", headers: { "User-Agent": "MarvelWatchlistPosterImporter/1.0" } });
  let type = (response.headers.get("content-type") || "").split(";")[0].toLowerCase();
  if (!response.ok || !type.startsWith("image/")) {
    const searchUrl = "https://marvelcinematicuniverse.fandom.com/api.php?action=query&list=search&srnamespace=6&srlimit=8&format=json&srsearch=" + encodeURIComponent(fileTitle.replace(/[_\.]/g, " ").replace(/\.jpg$|\.png$/i, ""));
    const searchResponse = await fetch(searchUrl, { headers: { "User-Agent": "MarvelWatchlistPosterImporter/1.0" } });
    const searchData = await searchResponse.json();
    const match = (searchData.query?.search || []).find(item => /\.(jpg|jpeg|png|webp)$/i.test(item.title));
    if (!match) throw new Error("Kein passender Fandom-Dateieintrag gefunden");
    url = "https://marvelcinematicuniverse.fandom.com/wiki/Special:FilePath/" + encodeURIComponent(match.title.replace(/^File:/, ""));
    response = await fetch(url, { redirect: "follow", headers: { "User-Agent": "MarvelWatchlistPosterImporter/1.0" } });
    type = (response.headers.get("content-type") || "").split(";")[0].toLowerCase();
  }
  if (!response.ok || !type.startsWith("image/")) throw new Error(`Kein Bildinhalt (${type || "unbekannt"})`);
  const ext = type.includes("png") ? "png" : type.includes("webp") ? "webp" : "jpg";
  const bytes = Buffer.from(await response.arrayBuffer());
  if (bytes.length < 5000) throw new Error("Bilddatei unerwartet klein");
  const filename = `${entry.id}-season-${seasonNo}.${ext}`;
  await fs.writeFile(path.join(posterDir, filename), bytes);
  entry.seasonPosters ||= [];
  entry.seasonPosters[seasonNo - 1] = `posters/${filename}`;
  entry.seasonPosterStatus = "verified-by-fandom-page";
  sourceRows.push({ id: entry.id, title: entry.title, year: entry.year, file: entry.seasonPosters[seasonNo - 1], source: `Fandom MCU Wiki – Staffel ${seasonNo}`, source_url: response.url || url, rights: "Staffelzuordnung auf Fandom-Serienseite ausgewiesen; Nutzungsrechte nicht bestätigt" });
  added++;
}
for (const mapping of seasonCurated) {
  const entry = data.entries.find(e => e.id === mapping.id);
  if (!entry || !Array.isArray(entry.seasonBreakdown)) continue;
  for (let i = 0; i < Math.min(mapping.files.length, entry.seasonBreakdown.length); i++) {
    if (!mapping.files[i]) continue;
    try { await saveSeasonImage(entry, i + 1, mapping.files[i]); }
    catch (error) { console.log(`SEASON FAIL ${entry.title} S${i+1}: ${error.message}`); }
  }
}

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
    const query = `"${entry.title}" ${entry.year} Marvel television series`;
    const wikiUrl = "https://en.wikipedia.org/w/api.php?action=query&generator=search&gsrnamespace=0&gsrlimit=6&prop=pageimages%7Cextracts&piprop=original&exintro=1&explaintext=1&exsentences=2&format=json&origin=*&gsrsearch=" + encodeURIComponent(query);
    const response = await fetch(wikiUrl, {
      signal: AbortSignal.timeout(10000),
      headers: { "User-Agent": "MarvelWatchlistPosterImporter/1.0 (series artwork source matching)" }
    });
    if (!response.ok) throw new Error(`Wikipedia HTTP ${response.status}`);
    const wikiData = await response.json();
    const pages = Object.values(wikiData.query?.pages || {});
    const target = normalize(entry.title);
    const matches = pages
      .filter(page => {
        const pageTitle = normalize(page.title);
        const extract = (page.extract || "").toLowerCase();
        const titleMatch = pageTitle === target || pageTitle.startsWith(target + " ") || pageTitle.includes(target);
        const yearMatch = pageTitle.includes(String(entry.year)) || extract.includes(String(entry.year));
        const seriesContext = /marvel|comic|animated television|television series|tv series|superhero/.test(extract + " " + pageTitle);
        return titleMatch && yearMatch && seriesContext && (page.original?.source || page.thumbnail?.source);
      })
      .sort((a, b) => normalize(a.title).length - normalize(b.title).length);
    if (!matches.length) {
      skipped++;
    } else {
      const page = matches[0];
      const imageUrl = page.original?.source || page.thumbnail.source;
      await saveImage(entry, imageUrl, `Wikipedia article image: ${page.title}`, "Copyright/licence not confirmed; verify the image file licence on Wikimedia/Wikipedia");
    }
  } catch (error) {
    console.log(`FAIL ${entry.title} (${entry.year}): ${error.message}`);
    failed++;
  }
  await sleep(120);
}


// For entries without a suitable image, create a clearly labelled local artwork placeholder.
// It fills the visual slot without pretending that an unrelated image belongs to the series.
for (const entry of data.entries) {
  if (entry.poster || entry.pilotPoster) continue;
  const safe = entry.title.replace(/[&<>"]/g, ch => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;" }[ch]));
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="900" viewBox="0 0 600 900"><defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="#4a1724"/><stop offset="1" stop-color="#111820"/></linearGradient></defs><rect width="600" height="900" fill="url(#g)"/><path d="M0 620L600 250M0 740L600 370" stroke="#a83c4e" stroke-opacity=".28" stroke-width="26"/><text x="50" y="130" fill="#e7cbd0" font-family="Arial,sans-serif" font-size="28" letter-spacing="8">MARVEL WATCHLIST</text><text x="50" y="430" fill="#fff" font-family="Arial,sans-serif" font-size="54" font-weight="700">${safe}</text><text x="50" y="500" fill="#c6c8ce" font-family="Arial,sans-serif" font-size="30">${entry.year}</text><rect x="50" y="710" width="500" height="90" rx="14" fill="#6d5128" fill-opacity=".85"/><text x="75" y="765" fill="#fff" font-family="Arial,sans-serif" font-size="26">BILDMOTIV NOCH OFFEN</text></svg>`;
  const filename = `${entry.id}-placeholder.svg`;
  await fs.writeFile(path.join(posterDir, filename), svg);
  entry.poster = `posters/${filename}`;
  entry.posterStatus = "placeholder";
  sourceRows.push({ id: entry.id, title: entry.title, year: entry.year, file: entry.poster, source: "Marvel Watchlist – automatisch erzeugter Platzhalter", source_url: "", rights: "Kein Serienmotiv zugeordnet; ausdrücklich als Platzhalter gekennzeichnet" });
}
await fs.writeFile(dataPath, JSON.stringify(data, null, 2) + "\n");
const csvEscape = value => '"' + String(value ?? "").replaceAll('"', '""') + '"';
const csv = [
  ["id","title","year","file","source","source_url","rights_note"].map(csvEscape).join(","),
  ...priorSourceRows,
  ...sourceRows.map(row => [row.id,row.title,row.year,row.file,row.source,row.source_url,row.rights].map(csvEscape).join(","))
].join("\n") + "\n";
await fs.writeFile("posters/SOURCES.csv", csv);
console.log(`FERTIG: ${added} Bilder lokal gespeichert; ${skipped} Einträge ohne passendes Bild bzw. bereits versorgt; ${failed} Fehler.`);
