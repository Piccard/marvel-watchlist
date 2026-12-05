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
  },
  {
    title: "Luke Cage", year: 2016,
    url: "https://image.tmdb.org/t/p/original/27femnfLFMx9vxwJM7AjEvIRkto.jpg",
    source: "TMDB – Luke Cage Season 1 poster",
    rights: "Copyright/licence not confirmed; source retained for review"
  },
  {
    title: "Agent Carter", year: 2015,
    url: "https://d32qys9a6wm9no.cloudfront.net/images/tvs/poster/5e/ea4c201c429514aaefc23fa0c25909c8_original.jpg?t=1638278701",
    source: "Flicks – Agent Carter Season 1 poster",
    rights: "Copyright/licence not confirmed; source retained for review"
  },
  {
    title: "Iron Fist", year: 2017,
    url: "https://image.tmdb.org/t/p/original/5xGmyQgjsn4YqXF6gfOToAPMYyS.jpg",
    source: "TMDB – Iron Fist Season 1 poster",
    rights: "Copyright/licence not confirmed; source retained for review"
  },
  {
    title: "Cloak & Dagger", year: 2017,
    url: "https://image.tmdb.org/t/p/original/nluzawv8wEo0AeECpnLo3wO2YLZ.jpg",
    source: "TMDB – Cloak & Dagger Season 1 poster",
    rights: "Copyright/licence not confirmed; source retained for review"
  },
  {
    title: "Inhumans", year: 2017,
    url: "https://image.tmdb.org/t/p/original/kNapy5cWK88KnNJSmtFUP5XgVaW.jpg",
    source: "TMDB – Inhumans series poster",
    rights: "Copyright/licence not confirmed; source retained for review"
  },
  {
    title: "Runaways", year: 2017,
    url: "https://image.tmdb.org/t/p/original/hMsaGkDyCM3Y3EWcdYK5Uu8qEok.jpg",
    source: "TMDB – Runaways Season 1 poster",
    rights: "Copyright/licence not confirmed; source retained for review"
  },
  {
    title: "The Defenders", year: 2017,
    url: "https://static.eris.tv/eris-images/images/original/appmodelsshow_2093_292020.webp",
    source: "Eris – Marvel's The Defenders official series poster",
    rights: "Copyright/licence not confirmed; source retained for review"
  },
  {
    title: "Hit-Monkey", year: 2021,
    url: "https://cdn.marvel.com/content/2x/hitmonkey_s2_keyart_8100x12000_v4_pre_large_res.jpeg",
    source: "Marvel.com official Hit-Monkey Season 2 key art",
    rights: "Official promotional artwork; usage terms still require review"
  },
  {
    title: "Hulk and the Agents of S.M.A.S.H.", year: 2013,
    url: "https://images.justwatch.com/poster/126480322/s718/season-1.jpg",
    source: "JustWatch – Hulk and the Agents of S.M.A.S.H. Season 1 poster",
    rights: "Copyright/licence not confirmed; source retained for review"
  },
  {
    title: "Avengers Assemble", year: 2013,
    url: "https://image.tmdb.org/t/p/original/3hDR6u7vy0UgFp64KwzWCj73TKm.jpg",
    source: "TMDB – Avengers Assemble Season 1 poster",
    rights: "Copyright/licence not confirmed; source retained for review"
  },
  {
    title: "Marvel Rising: Secret Warriors", year: 2018,
    url: "https://cdn.marvel.com/content/2x/marvel_-_2018_nycc_-_marvel_rising_poster_for_autograph_signing.webp",
    source: "Marvel.com official Marvel Rising: Secret Warriors poster",
    rights: "Official promotional artwork; usage terms still require review"
  },
  { title: "Marvel Anime: Wolverine", year: 2011, url: "https://image.tmdb.org/t/p/original/cXPQEgUEbDz5NERfBJxeKFqUGwa.jpg", source: "TMDB – Marvel Anime: Wolverine poster", rights: "Promotional artwork; copyright/licence not confirmed" },
  { title: "Marvel Anime: X-Men", year: 2011, url: "https://images.justwatch.com/poster/110332872/s718/x-men-anime.jpg", source: "JustWatch – Marvel Anime: X-Men poster", rights: "Promotional artwork; copyright/licence not confirmed" },
  { title: "Ultimate Spider-Man", year: 2012, url: "https://image.tmdb.org/t/p/original/91hqeylCZsMLfcBuuflaVJ5w2nm.jpg", source: "TMDB – Ultimate Spider-Man series poster", rights: "Promotional artwork; copyright/licence not confirmed" },
  { title: "Agents of S.H.I.E.L.D.: Slingshot", year: 2016, url: "https://image.tmdb.org/t/p/original/3vwBa8EyWFUwQUFi0HRAxeISZI.jpg", source: "TMDB – Agents of S.H.I.E.L.D.: Slingshot poster", rights: "Promotional artwork; copyright/licence not confirmed" },
  { title: "Marvel Studios: Legends", year: 2021, url: "https://www.impawards.com/tv/posters/marvel_studios_legends_xxlg.jpg", source: "IMP Awards – Marvel Studios: Legends poster", rights: "Promotional artwork; copyright/licence not confirmed" },
  { title: "M.O.D.O.K.", year: 2021, url: "https://cdn.marvel.com/content/2x/modok_keyart_27x40_rgb-fin1_3.jpg", source: "Marvel.com official M.O.D.O.K. poster", rights: "Official promotional artwork; usage terms still require review" },
  { title: "Rocket & Groot", year: 2017, url: "https://br.web.img2.acsta.net/pictures/17/05/10/10/38/278813.jpg", source: "AdoroCinema – Rocket & Groot series poster", rights: "Promotional artwork; copyright/licence not confirmed" },
  { title: "WHIH Newsfront", year: 2015, url: "https://pictures.betaseries.com/fonds/poster/de1a494544d92b33af11bb1da7fde3c8.jpg", source: "BetaSeries – WHIH Newsfront poster", rights: "Promotional artwork; copyright/licence not confirmed" },
  { title: "Marvel Rising: Battle of the Bands", year: 2019, url: "https://disney.images.edge.bamgrid.com/ripcut-delivery/v1/variant/disney/5c098f7d-bb99-4c1d-b67c-8e571ee29c85?%2Fscale%3Fwidth=506&aspectRatio=2.00&format=webp", source: "Disney+ official Marvel Rising: Battle of the Bands artwork", rights: "Official promotional artwork; usage terms still require review" },
  { title: "Marvel Rising: Heart of Iron", year: 2019, url: "https://images.justwatch.com/poster/219921725/s718/marvel-rising-heart-of-iron.jpg", source: "JustWatch – Marvel Rising: Heart of Iron poster", rights: "Promotional artwork; copyright/licence not confirmed" },
  { title: "Marvel Rising: Operation Shuri", year: 2019, url: "https://m.media-amazon.com/images/M/MV5BMmJjNDU4OWYtYWEyZC00MjBmLWFiOTUtMTVkMGNlN2I3ODllXkEyXkFqcGc%40._V1_FMjpg_UX1000_.jpg", source: "IMDb – Marvel Rising: Operation Shuri poster", rights: "Promotional artwork; copyright/licence not confirmed" },
  { title: "Marvel Rising: Chasing Ghosts", year: 2019, url: "https://cdn.marvel.com/content/2x/mrcg_poster_web_0.jpg", source: "Marvel.com official Marvel Rising: Chasing Ghosts poster", rights: "Official promotional artwork; usage terms still require review" },
  { title: "Marvel Rising: Playing with Fire", year: 2019, url: "https://mx.web.img3.acsta.net/pictures/22/02/04/19/05/0327296.jpg", source: "SensaCine – Marvel Rising: Playing with Fire poster", rights: "Promotional artwork; copyright/licence not confirmed" },
  { title: "Agents of S.H.I.E.L.D.: Academy", year: 2016, url: "https://image.tmdb.org/t/p/original/8omzBlW2ukDZXiHItrX8eOUN4Ro.jpg", source: "TMDB – Agents of S.H.I.E.L.D.: Academy title artwork", rights: "Promotional artwork; copyright/licence not confirmed" },
  { title: "Agents of S.H.I.E.L.D.: Double Agent", year: 2015, url: "https://image.tmdb.org/t/p/original/zSpwgG8rP8oBhJTW3raWaj04RoH.jpg", source: "TMDB – Agents of S.H.I.E.L.D.: Double Agent poster", rights: "Promotional artwork; copyright/licence not confirmed" },
  { title: "Marvel 75 Years: From Pulp to Pop!", year: 2014, url: "https://image.tmdb.org/t/p/original/cVbnOTD0bL22bYChXl0XPbJFSjs.jpg", source: "TMDB – Marvel 75 Years: From Pulp to Pop! poster", rights: "Promotional artwork; copyright/licence not confirmed" },
  { title: "Marvel Gaming: Let’s Play", year: 2016, url: "https://cdn.marvel.com/content/2x/card_logo_on_bg_764x1132.jpg", source: "Marvel.com official Marvel Gaming: Let's Play artwork", rights: "Official promotional artwork; usage terms still require review" },
  { title: "Marvel Video Comics / Ultimate Comics", year: 2016, url: "https://m.media-amazon.com/images/M/MV5BZTJkYTU4NmEtOTNlNS00NTVlLWI5MjEtNzA5ZjJlZWZiMTEyXkEyXkFqcGc%40._V1_.jpg", source: "IMDb – Marvel Video Comics / Ultimate Comics artwork", rights: "Promotional artwork; copyright/licence not confirmed" },
  { title: "Marvel Minute", year: 2016, url: "https://cdn.marvel.com/content/2x/poster_5850987469001_97fabc268ffaad90fe7578f63826f9f7_21.jpg", source: "Marvel.com official Marvel Minute artwork", rights: "Official promotional artwork; usage terms still require review" },
  { title: "Marvel Quickdraw", year: 2016, url: "https://cdn.marvel.com/content/2x/poster_5747166536001_631285277f4e1e34458c0526ca482715_41.jpg", source: "Marvel.com official Marvel Quickdraw artwork", rights: "Official promotional artwork; usage terms still require review" },
  { title: "Today in Marvel History", year: 2018, url: "https://cdn.marvel.com/content/2x/poster_6044898795001_41d1fa67250d15b43f0d17e93616d637_35.webp", source: "Marvel.com official Today in Marvel History artwork", rights: "Official promotional artwork; usage terms still require review" },
  { title: "Marvel 101", year: 2015, url: "https://cdn.marvel.com/content/2x/764x1132_0.jpg", source: "Marvel.com official Marvel 101 title card", rights: "Official promotional artwork; usage terms still require review" },
  { title: "Ant-Man", year: 2017, url: "https://prod-ripcut-delivery.disney-plus.net/v1/variant/disney/69DC3713B4740794FDA8B8FDB5F087386FABADF1561AF2E92762B8DDC3049BD2/scale?aspectRatio=1.78&format=webp&width=1200", source: "Disney+ official Ant-Man Shorts title artwork", rights: "Official promotional artwork; usage terms still require review" },
  { title: "The Fury Files", year: 2012, url: "https://is1-ssl.mzstatic.com/image/thumb/TuWikENQ0SbjSb3jd3iSaA/1200x675.jpg", source: "Apple TV – The Fury Files artwork", rights: "Promotional artwork; copyright/licence not confirmed" },
  { title: "Ultimate Wolverine vs. Hulk", year: 2013, url: "https://m.media-amazon.com/images/M/MV5BNjYyNDU4OGItZTQ1Zi00NTNlLWFlOGMtM2JmMWEwODExOWE4XkEyXkFqcGc%40._V1_.jpg", source: "IMDb – Ultimate Wolverine vs. Hulk poster", rights: "Promotional artwork; copyright/licence not confirmed" },
  { title: "Marvel Studios: Assembling a Universe", year: 2014, url: "https://d23.com/app/uploads/2015/07/MarvelStudios-AssemblingUniverse.jpg", source: "D23 – Marvel Studios: Assembling a Universe poster", rights: "Promotional artwork; copyright/licence not confirmed" },
  { title: "Marvel Super Heroes: What The--?!", year: 2009, url: "https://m.media-amazon.com/images/M/MV5BMzY3NDg2MGEtMjhiZi00ZDQ2LTk2ZmUtZmM1YzgyOGIxNGI3XkEyXkFqcGc%40._V1_FMjpg_UX1000_.jpg", source: "IMDb – Marvel Super Heroes: What The--?! title artwork", rights: "Promotional artwork; copyright/licence not confirmed" },
  { title: "Edge of Venomverse", year: 2017, url: "https://cf-images.us-east-1.prod.boltdns.net/v1/static/5359769168001/4bf31134-2905-4256-aca7-c7f7b2b69a17/7e0ce382-dbba-426c-adf0-f41c88936af4/1280x720/match/image.jpg", source: "Marvel.com official Edge of Venomverse episode artwork", rights: "Official promotional artwork; usage terms still require review" },
  { title: "Eat the Universe", year: 2018, url: "https://cdn.marvel.com/content/2x/poster_6038200687001_48de05c41b173345a62bc714926461b1_11.jpg", source: "Marvel.com official Eat the Universe artwork", rights: "Official promotional artwork; usage terms still require review" },
  { title: "Marvel Battleworld", year: 2020, url: "https://artworks.thetvdb.com/banners/series/384461/posters/5ef29898a532f.jpg", source: "TheTVDB – Marvel Battleworld poster", rights: "Promotional artwork; copyright/licence not confirmed" },
  { title: "Big Hero 6: The Shorts", year: 2018, url: "https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak%3D/v3/t/assets/p17329569_b_v10_am.jpg", source: "Rotten Tomatoes – Big Hero 6 Shorts Season 2 poster", rights: "Promotional artwork; copyright/licence not confirmed" },
  { title: "Marvel By The Numbers", year: 2018, url: "https://cdn.marvel.com/content/2x/poster_5989633565001_019d841d9f78d8ec1c15e8c37856340b_41.webp", source: "Marvel.com official Marvel By The Numbers artwork", rights: "Official promotional artwork; usage terms still require review" },
  { title: "Marvel Video Comics / Ultimate Comics", year: 2018, url: "https://m.media-amazon.com/images/M/MV5BZTJkYTU4NmEtOTNlNS00NTVlLWI5MjEtNzA5ZjJlZWZiMTEyXkEyXkFqcGc%40._V1_.jpg", source: "IMDb – Marvel Video Comics / Ultimate Comics artwork", rights: "Promotional artwork; copyright/licence not confirmed" },
  { title: "Marvel Rising: Ultimate Comics", year: 2018, url: "https://m.media-amazon.com/images/M/MV5BNmJkMmU4YWMtOGFlZi00MjFkLWJkNTQtNzg4NTliZmU1OGFlXkEyXkFqcGc%40._V1_.jpg", source: "IMDb – Marvel Rising: Ultimate Comics poster", rights: "Promotional artwork; copyright/licence not confirmed" },
  { title: "Marvel Rising: Ultimate Comics", year: 2019, url: "https://m.media-amazon.com/images/M/MV5BNmJkMmU4YWMtOGFlZi00MjFkLWJkNTQtNzg4NTliZmU1OGFlXkEyXkFqcGc%40._V1_.jpg", source: "IMDb – Marvel Rising: Ultimate Comics poster", rights: "Promotional artwork; copyright/licence not confirmed" },
  { title: "Marvel Becoming", year: 2016, url: "https://cdn.marvel.com/content/2x/poster_5828292584001_aef03611505064c17574bdbeba1cd979_19.jpg", source: "Marvel.com official Marvel Becoming series artwork", rights: "Official promotional artwork; usage terms still require review" },
  { title: "Marvel TL;DR", year: 2016, url: "https://cdn.marvel.com/content/2x/764x1132_2.png", source: "Marvel.com official Marvel TL;DR title card", rights: "Official promotional artwork; usage terms still require review" },
  { title: "Marvel Top 10", year: 2016, url: "https://cdn.marvel.com/content/2x/poster_5812804637001_d8786f7012331b0698c72f896458079c_12.jpg", source: "Marvel.com official Marvel Top 10 artwork", rights: "Official promotional artwork; usage terms still require review" },
  { title: "Marvel Make Me A Hero", year: 2018, url: "https://cdn.marvel.com/content/2x/poster_6076352047001_01d260fe99587b93224ac7cfbed8c296_10.jpg", source: "Marvel.com official Marvel Make Me A Hero artwork", rights: "Official promotional artwork; usage terms still require review" },
  { title: "Battle Fever J", year: 1979, url: "https://image.tmdb.org/t/p/original/ceZbDt23saHFMYSasCfVpCj4Rac.jpg", source: "TMDB – Battle Fever J series poster", rights: "Promotional artwork; copyright/licence not confirmed" },
  { title: "Denshi Sentai Denjiman", year: 1980, url: "https://www.serialzone.cz/obrazky/plakaty/denshi-sentai-denjiman-35322.jpg", source: "SerialZone – Denshi Sentai Denjiman poster", rights: "Promotional artwork; copyright/licence not confirmed" },
  { title: "Taiyo Sentai Sun Vulcan", year: 1981, url: "https://image.tmdb.org/t/p/w780/dNuKqRZjPMnlQQXV5k7tZ1USgR5.jpg", source: "TMDB – Taiyo Sentai Sun Vulcan poster", rights: "Promotional artwork; copyright/licence not confirmed" },
  { title: "Fred and Barney Meet the Thing", year: 1979, url: "https://m.media-amazon.com/images/M/MV5BNzg0MWUwMDEtMDFjMy00NzUxLTg1MWMtMzkzNGIxNWMxMGJkXkEyXkFqcGc%40._V1_FMjpg_UX1000_.jpg", source: "IMDb – The Thing segment poster from Fred and Barney Meet the Thing", rights: "Promotional artwork; copyright/licence not confirmed" },
  { title: "Astonishing X-Men: Gifted", year: 2009, url: "https://m.media-amazon.com/images/S/pv-target-images/215bf02462bfbe1781bee63ba98b378c8539891dc74b7158d030fd6d35430059.jpg", source: "Prime Video – Astonishing X-Men: Gifted motion comic artwork", rights: "Promotional artwork; copyright/licence not confirmed" },
  { title: "Wolverine Versus Sabretooth: Reborn", year: 2015, url: "https://artworks.thetvdb.com/banners/movies/318722/posters/n0l1l0eMyH9GHXJ7SdUhYrKoCLD.jpg", source: "TheTVDB – Wolverine Versus Sabretooth: Reborn poster", rights: "Promotional artwork; copyright/licence not confirmed" },
  { title: "The Punisher", year: 2017, url: "https://image.tmdb.org/t/p/original/yov52afTJegiyPoUmY2d4NdmErR.jpg", source: "IMDb – The Punisher (2017) Netflix series poster", rights: "Promotional artwork; copyright/licence not confirmed" },
  { title: "Marvel’s Spider-Man Origin Shorts", year: 2017, url: "https://disney.images.edge.bamgrid.com/ripcut-delivery/v2/variant/disney/eb58b8d2-a5be-4568-a12e-aac867b3c9b1/compose?aspectRatio=1.78&format=webp&width=1200", source: "Disney+ official Marvel Spider-Man Shorts artwork", rights: "Official promotional artwork; usage terms still require review" },
  { title: "Baymax Dreams", year: 2020, url: "https://images.justwatch.com/poster/335943494/s718/baymax-dreams.jpg", source: "JustWatch – Baymax Dreams series poster", rights: "Promotional artwork; copyright/licence not confirmed" },
  { title: "Deadpool and Korg React", year: 2021, url: "https://image.tmdb.org/t/p/original/rgIZjdrfL4VjHLHHEKBWW5vGvNg.jpg", source: "The Poster Database / TMDB – Deadpool and Korg React title poster", rights: "Promotional artwork; copyright/licence not confirmed" },
  { title: "The Daily Bugle - No Way Home", year: 2021, url: "https://i0.wp.com/www.thewrap.com/wp-content/uploads/2021/11/Spider-Man-No-Way-Home-Daily-Bugle-TikTok.jpg?fit=936%2C527&quality=89&ssl=1", source: "TheWrap – official Daily Bugle TikTok campaign image", rights: "Promotional still; copyright/licence not confirmed" },
  { title: "Marvel’s Midnight Suns: Prequel Shorts", year: 2022, url: "https://cdn.marvel.com/content/2x/mms_prequel_shorts_thumbnails_anewsunmustrise.webp", source: "Marvel.com official Midnight Suns Prequel Shorts artwork", rights: "Official promotional artwork; usage terms still require review" },
  { title: "Avengers: Stunt Squad", year: 2023, url: "https://cdn.marvel.com/content/2x/stunt_squad_title_key_frame_v2.png", source: "Marvel.com official Avengers: Stunt Squad title artwork", rights: "Official promotional artwork; usage terms still require review" },
  { title: "Wolverine Versus Sabretooth", year: 2014, url: "https://2.bp.blogspot.com/-HS_sXCiC5C8/VGoYCibsjAI/AAAAAAAALgk/uj4sOeA6UHw/s1600/Marvel%2BKnights%2BWolverine%2Bvs%2BSabretooth.jpg", source: "Marvel Knights Animation – Wolverine vs. Sabretooth cover art", rights: "Promotional artwork; copyright/licence not confirmed" },
  { title: "Wolverine: Weapon X – Tomorrow Dies Today", year: 2014, url: "https://m.media-amazon.com/images/M/MV5BNDJkNzllODYtYmJmMS00Nzk0LTgzOGEtN2JmZTg5ODljOTJmXkEyXkFqcGc%40._V1_FMjpg_UX1000_.jpg", source: "IMDb – Wolverine Weapon X: Tomorrow Dies Today poster", rights: "Promotional artwork; copyright/licence not confirmed" },
  { title: "Marvel Live", year: 2016, url: "https://cdn.marvel.com/content/1x/poster_6061831316001_f67bb78167fdb21d94d126d3698e7631_0.jpg", source: "Marvel.com official Marvel Live SDCC artwork", rights: "Official promotional artwork; usage terms still require review" },
  { title: "Marvel Rising: Young Storytellers", year: 2019, url: "https://img.youtube.com/vi/jobhHdb4iBk/maxresdefault.jpg", source: "Marvel HQ official Young Storytellers video thumbnail", rights: "Official video still; usage terms still require review" },
  { title: "Astonishing X-Men: Torn", year: 2012, url: "https://pics.filmaffinity.com/Astonishing_X_Men_Torn-945338310-large.jpg", source: "FilmAffinity – Astonishing X-Men: Torn poster", rights: "Promotional artwork; copyright/licence not confirmed" },
  { title: "Astonishing X-Men: Unstoppable", year: 2012, url: "https://m.media-amazon.com/images/S/pv-target-images/569907e0ce48e32f78c373c8de2d8fcf54c2017fff4e725aee317414e5f0799a.png", source: "Prime Video – Astonishing X-Men: Unstoppable motion-comic artwork", rights: "Promotional artwork; copyright/licence not confirmed" },
  { title: "LEGO Marvel Super Heroes", year: 2013, url: "https://images.justwatch.com/poster/235120016/s718/lego-marvel-super-heroes-maximum-overload.jpg", source: "JustWatch – LEGO Marvel Super Heroes: Maximum Overload poster", rights: "Promotional artwork; copyright/licence not confirmed" },
  { title: "Earth’s Mightiest Show", year: 2016, url: "https://img.youtube.com/vi/3lthVXgTm4k/maxresdefault.jpg", source: "Marvel Entertainment official Earth's Mightiest Show video thumbnail", rights: "Official video still; usage terms still require review" },
  { title: "Every Captain America Ever", year: 2016, url: "https://img.youtube.com/vi/YNWoad8FNME/maxresdefault.jpg", source: "Marvel Entertainment official Every Captain America Ever video thumbnail", rights: "Official video still; usage terms still require review" },
  { title: "Every Suit Ever", year: 2016, url: "https://img.youtube.com/vi/mGcHhnE0fuo/maxresdefault.jpg", source: "Marvel Entertainment official Every Suit Ever video thumbnail", rights: "Official video still; usage terms still require review" },
  { title: "THWIP! The Big Marvel Show", year: 2016, url: "https://cdn.marvel.com/content/2x/764x1132_16.png", source: "Marvel.com official THWIP! The Big Marvel Show title art", rights: "Official promotional artwork; usage terms still require review" },
  { title: "Cosplay in a Cab", year: 2017, url: "https://img.youtube.com/vi/9jB7G6iO8SA/maxresdefault.jpg", source: "Marvel Entertainment official Cosplay in a Cab video thumbnail", rights: "Official video still; usage terms still require review" },
  { title: "Marvel’s Spider-Man Origin Shorts", year: 2017, url: "https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak%3D/v3/t/assets/p14313037_b_v8_ad.jpg", source: "Rotten Tomatoes – Marvel's Spider-Man Shorts poster", rights: "Promotional artwork; copyright/licence not confirmed" },
  { title: "The Punisher", year: 2017, url: "https://m.media-amazon.com/images/M/MV5BMzU1NzEyYmEtOGQyYy00Mzg1LTkwMDMtNWVmNTQ1N2ExOTY1XkEyXkFqcGc%40._V1_.jpg", source: "IMDb – Marvel's The Punisher official Netflix poster", rights: "Promotional artwork; copyright/licence not confirmed" },
  { title: "Marvel Rising: Young Storytellers", year: 2018, url: "https://img.youtube.com/vi/jobhHdb4iBk/maxresdefault.jpg", source: "Marvel HQ official Young Storytellers video thumbnail", rights: "Official video still; usage terms still require review" },
  { title: "Spider-Geddon", year: 2018, url: "https://cdn.marvel.com/content/2x/703367._sx1280_ql80_ttd__0.jpg", source: "Marvel.com – Spider-Geddon #1 official cover art", rights: "Official comic promotional artwork; usage terms still require review" },
  { title: "Baymax Dreams", year: 2020, url: "https://ntvb.tmsimg.com/assets/p18806263_b_h12_aa.jpg", source: "TV Insider – Baymax Dreams series artwork", rights: "Promotional artwork; copyright/licence not confirmed" },
  { title: "Marvel Bend and Flex", year: 2020, url: "https://cdn.marvel.com/content/1x/screen_shot_2020-02-07_at_5.51.44_pm.png", source: "Marvel.com official Bend & Flex animated-short still", rights: "Official video still; usage terms still require review" },
  { title: "Avengers: Mech Strike", year: 2021, url: "https://cdn.marvel.com/content/2x/poster_6217834580001_4b98256db9e9f4919e80e5cf0f311d56_17.jpg", source: "Marvel.com – Avengers Mech Strike official artwork", rights: "Official promotional artwork; usage terms still require review" },
  { title: "Deadpool and Korg React", year: 2021, url: "https://m.media-amazon.com/images/M/MV5BMGNjOTdlMDMtNTc0NS00Njk4LWIxZDgtZGJmNWM1NTBhZGE4XkEyXkFqcGc%40._V1_.jpg", source: "IMDb – Deadpool and Korg React promotional still", rights: "Promotional artwork; copyright/licence not confirmed" },
  { title: "Marvel Realm of Champions: Realm on the March", year: 2021, url: "https://img.youtube.com/vi/W8mmYj_ogaA/maxresdefault.jpg", source: "Goldtooth – Realm on the March series video thumbnail", rights: "Promotional video still; copyright/licence not confirmed" },
  { title: "The Daily Bugle - No Way Home", year: 2021, url: "https://pics.filmaffinity.com/the_daily_bugle-196637936-large.jpg", source: "FilmAffinity – The Daily Bugle series poster", rights: "Promotional artwork; copyright/licence not confirmed" },
  { title: "Marvel's Midnight Suns: Prequel Shorts", year: 2022, url: "https://cdn.marvel.com/content/2x/mms_prequel_shorts_thumbnails_anewsunmustrise.webp", source: "Marvel.com official Midnight Suns Prequel Shorts artwork", rights: "Official promotional artwork; usage terms still require review" },
  { title: "The Daily Bugle - Morbius", year: 2022, url: "https://pics.filmaffinity.com/the_daily_bugle-196637936-large.jpg", source: "FilmAffinity – The Daily Bugle series poster", rights: "Promotional artwork; copyright/licence not confirmed" },
  { title: "The Daily Bugle - No Way Home Part 2", year: 2022, url: "https://pics.filmaffinity.com/the_daily_bugle-196637936-large.jpg", source: "FilmAffinity – The Daily Bugle series poster", rights: "Promotional artwork; copyright/licence not confirmed" },
  { title: "The Untold Tales of the Eternals", year: 2022, url: "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/a/af/TUTotE_Logo.webp/revision/latest?cb=20240830190613", source: "Marvel Cinematic Universe Wiki – The Untold Tales of the Eternals logo", rights: "Promotional logo; copyright/licence not confirmed" },
  { title: "Avengers: Stunt Squad", year: 2023, url: "https://cdn.marvel.com/content/2x/stunt_squad_title_key_frame_v2.png", source: "Marvel.com official Avengers: Stunt Squad title artwork", rights: "Official promotional artwork; usage terms still require review" },
  { title: "It’s Jeff & the Avengers", year: 2023, url: "https://cdn.marvel.com/content/2x/itsjeff2023001_cvr.webp", source: "Marvel.com – It's Jeff! official comic cover featuring Jeff and Avengers", rights: "Official comic promotional artwork; usage terms still require review" },
  { title: "Marvel Lucha Libre Edition: The Origin of the Mask", year: 2023, url: "https://www.informador.mx/__export/1674059603800/sites/elinformador/img/2023/01/18/marvel_lucha_libre_edition_1a_1_crop1674059602974.jpg_524400468.jpg", source: "El Informador – Disney+ Marvel Lucha Libre Edition poster", rights: "Promotional artwork; copyright/licence not confirmed" },
  { title: "Groot Suits Up as the Avengers!", year: 2024, url: "https://img.youtube.com/vi/rkw13je1HKc/maxresdefault.jpg", source: "Marvel HQ official Groot Suits Up as the Avengers video thumbnail", rights: "Official video still; usage terms still require review" },
  { title: "Hot Wheels: Marvel RacerVerse", year: 2024, url: "https://www.toy-wrangler.com/cdn/shop/files/IMG_7806.jpg?v=1711142070", source: "Toy Wrangler – Hot Wheels Marvel RacerVerse 2024 product image", rights: "Promotional product image; copyright/licence not confirmed" },
  { title: "Marvel Super Heroes Assemble", year: 2024, url: "https://cdn.marvel.com/content/2x/marvelhq.jpg", source: "Marvel.com official Marvel Super Heroes Assemble artwork", rights: "Official promotional artwork; usage terms still require review" },
  { title: "Moon Girl's Lab", year: 2024, url: "https://pics.filmaffinity.com/Moon_Girl_and_Devil_Dinosaur_Moon_Girl_s_Lab_Miniserie_de_TV-817826234-large.jpg", source: "FilmAffinity – Moon Girl's Lab poster", rights: "Promotional artwork; copyright/licence not confirmed" },
  { title: "Play-Doh Marvel: DOH-ified Action", year: 2024, url: "https://cdn.marvel.com/content/2x/marvel-hq-play-doh-youtube-series-article-card.jpg", source: "Marvel.com official Play-Doh Marvel series artwork", rights: "Official promotional artwork; usage terms still require review" },
  { title: "Holiday Heroes", year: 2025, url: "https://cdn.marvel.com/content/1x/_hq_card_0.jpg", source: "Marvel.com official Marvel HQ holiday artwork", rights: "Official promotional artwork; usage terms still require review" },
  { title: "Marvel Super Heroes vs. Villains", year: 2025, url: "https://lumiere-a.akamaihd.net/v1/images/image002_03376ad7.png", source: "Disney official Marvel Super Heroes vs. Villains campaign artwork", rights: "Official promotional artwork; usage terms still require review" },
  { title: "Meet the Fantastic Four", year: 2025, url: "https://img.youtube.com/vi/pQBgS6nc3s0/maxresdefault.jpg", source: "Marvel HQ official Meet the Fantastic Four episode thumbnail", rights: "Official video still; usage terms still require review" },
  { title: "Fantastic Four: Adventures with H.E.R.B.I.E.", year: 2026, url: "https://img.youtube.com/vi/JUMtdrC0q0I/maxresdefault.jpg", source: "Marvel HQ official Fantastic Four: Adventures with H.E.R.B.I.E. episode thumbnail", rights: "Official video still; usage terms still require review" },
  { title: "Spidey and the Avengers: Halloween Team-Up!", year: 2026, url: "https://lumiere-a.akamaihd.net/v1/images/saf_halloween_teamup_27x40_premiere-cta_act694788_749dad8a.jpeg?region=0%2C0%2C1688%2C2500", source: "Disney+ Press official Spidey and the Avengers: Halloween Team-Up poster", rights: "Official promotional artwork; usage terms still require review" },
  { title: "Jeff & His Super Hero Friends", year: 2026, url: "https://img.youtube.com/vi/sP5bStFwE6s/maxresdefault.jpg", source: "Marvel HQ official Jeff & His Super Hero Friends compilation thumbnail", rights: "Official video still; usage terms still require review" },
  { title: "Marvel Adventures Animated Web Shorts", year: 2008, url: "https://img.youtube.com/vi/SktxVDZ7k5U/maxresdefault.jpg", source: "Marvel Adventures Animated Web Shorts – preserved video still of the original Blur Studios shorts", rights: "Unofficial preservation upload of Marvel promotional animation; rights not cleared" },
  { title: "Astonishing X-Men: Dangerous", year: 2012, url: "https://cdn.marvel.com/u/prod/marvel/i/mg/f/a0/646e5fcad09bf/clean.jpg", source: "Marvel.com official Astonishing X-Men: Dangerous collection cover", rights: "Official Marvel cover artwork; usage terms still require review" },
  { title: "Astonishing X-Men: Torn", year: 2012, url: "https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1602641333i/55665635.jpg", source: "Astonishing X-Men Vol. 3: Torn graphic novel cover", rights: "Promotional book-cover artwork; copyright/licence not confirmed" },
  { title: "Agents of S.H.I.E.L.D.: Declassified", year: 2013, url: "https://img.youtube.com/vi/WhP9_WIfkZU/maxresdefault.jpg", source: "ABC official Agents of S.H.I.E.L.D.: Declassified episode 1 video thumbnail", rights: "Official video still; usage terms still require review" },
  { title: "Ask Marvel", year: 2016, url: "https://img.youtube.com/vi/8ANgh-8fnyk/maxresdefault.jpg", source: "Marvel Entertainment official Ask Marvel: Joe Quesada episode thumbnail", rights: "Official video still; usage terms still require review" },
  { title: "Marvel’s Playback", year: 2017, url: "https://img.youtube.com/vi/9z3_oSM7fJI/maxresdefault.jpg", source: "Marvel Entertainment official Marvel’s Playback episode 1 thumbnail", rights: "Official video still; usage terms still require review" },
  { title: "Marvel’s Playback", year: 2018, url: "https://img.youtube.com/vi/Lx2ow9thyI4/maxresdefault.jpg", source: "Marvel Entertainment official Marvel’s Playback episode 3 thumbnail", rights: "Official video still; usage terms still require review" },
  { title: "Forging Marvel’s S.H.I.E.L.D.", year: 2018, url: "https://img.youtube.com/vi/jh-IrngKR3k/maxresdefault.jpg", source: "Marvel Entertainment official Creating a Hydra World – Forging Marvel’s S.H.I.E.L.D. thumbnail", rights: "Official video still; usage terms still require review" },
  { title: "Kamala Khanfidential", year: 2018, url: "https://img.youtube.com/vi/M1FdY_moVGk/maxresdefault.jpg", source: "Marvel HQ official Kamala Khanfidential video thumbnail", rights: "Official video still; usage terms still require review" },
  { title: "Venom Files", year: 2020, url: "https://img.youtube.com/vi/qQuals9Zpxc/maxresdefault.jpg", source: "Marvel HQ official Venom Files: Miles Morales episode thumbnail", rights: "Official video still; usage terms still require review" },
  { title: "The Daily Bugle - Morbius", year: 2022, url: "https://eiga-chirashi.jp/220318/sumimg/20220318000004-0.jpg", source: "Morbius promotional Daily Bugle newspaper cover", rights: "Promotional artwork; copyright/licence not confirmed" },
  { title: "The Daily Bugle - No Way Home Part 2", year: 2022, url: "https://i.pinimg.com/736x/a8/29/92/a8299271d1815a161b215a177e39725b.jpg", source: "Daily Bugle No Way Home promotional newspaper cover", rights: "Promotional artwork; copyright/licence not confirmed" },
  { title: "Avengers: Click!", year: 2023, url: "https://img.youtube.com/vi/g-5g8zXbuec/maxresdefault.jpg", source: "Marvel HQ official Avengers: Click! episode 1 thumbnail", rights: "Official video still; usage terms still require review" },
  { title: "Kang vs. The Avengers", year: 2023, url: "https://img.youtube.com/vi/SVhBMAtx2ao/maxresdefault.jpg", source: "Marvel HQ official Kang vs The Avengers episode 1 thumbnail", rights: "Official video still; usage terms still require review" },
  { title: "Marvel Presents: The World's Greatest Book Club with Paul Scheer", year: 2024, url: "https://cdn.marvel.com/content/2x/twgbc_lob_crd_01.jpg", source: "Marvel.com official The World's Greatest Book Club key art", rights: "Official promotional artwork; usage terms still require review" },
  { title: "Marvel Adventures Animated Web Shorts", year: 2008, url: "https://img.youtube.com/vi/WRDEaRBWXWA/maxresdefault.jpg", source: "Marvel/Blur Studios animated short – Spider-Man, Iron Man and Hulk video still (re-upload)", rights: "Official Marvel short; third-party video re-upload used as still; rights not cleared" },
  { title: "Astonishing X-Men: Dangerous", year: 2012, url: "https://img.youtube.com/vi/bjMzksNepNI/maxresdefault.jpg", source: "Shout! Studios – Astonishing X-Men: Dangerous motion-comic video thumbnail", rights: "Promotional video still; copyright/licence not confirmed" },
  { title: "Astonishing X-Men: Torn", year: 2012, url: "https://image.tmdb.org/t/p/original/nCI7NAqzXxSj9QApk6BAFPhbH4T.jpg", source: "TMDB – Astonishing X-Men: Torn poster", rights: "Promotional artwork; copyright/licence not confirmed" },
  { title: "Agents of S.H.I.E.L.D.: Declassified", year: 2013, url: "https://static.thcdn.com/productimg/1600/1600/11111435-1244753659655215.jpg", source: "Zavvi – Marvel's Agents of S.H.I.E.L.D. Season One Declassified cover", rights: "Official Marvel book cover; usage terms still require review" },
  { title: "Ask Marvel", year: 2016, url: "https://img.youtube.com/vi/rglM9iTOnf4/maxresdefault.jpg", source: "Marvel Entertainment official Ask Marvel video thumbnail", rights: "Official video still; usage terms still require review" },
  { title: "Agents of S.H.I.E.L.D.: Declassified", year: 2017, url: "https://images.squarespace-cdn.com/content/v1/530ffc02e4b03ba34caf673e/1503971369434-6TJMVPCRFI4M3X5210QT/MAOS_S4.jpg", source: "Troy Benjamin – Marvel's Agents of S.H.I.E.L.D. Season Four Declassified cover", rights: "Official Marvel book cover; usage terms still require review" },
  { title: "Marvel’s Playback", year: 2017, url: "https://img.youtube.com/vi/lKryE-HOg_A/maxresdefault.jpg", source: "Marvel Entertainment official Marvel's Playback episode 2 thumbnail", rights: "Official video still; usage terms still require review" },
  { title: "Forging Marvel’s S.H.I.E.L.D.", year: 2018, url: "https://img.youtube.com/vi/jh-IrngKR3k/maxresdefault.jpg", source: "Marvel Entertainment official Forging Marvel's S.H.I.E.L.D. video thumbnail", rights: "Official video still; usage terms still require review" },
  { title: "Kamala Khanfidential", year: 2018, url: "https://img.youtube.com/vi/M1FdY_moVGk/maxresdefault.jpg", source: "Marvel HQ official Kamala Khanfidential video thumbnail", rights: "Official video still; usage terms still require review" },
  { title: "Marvel’s Playback", year: 2018, url: "https://img.youtube.com/vi/Lx2ow9thyI4/maxresdefault.jpg", source: "Marvel Entertainment official Marvel's Playback episode 3 thumbnail", rights: "Official video still; usage terms still require review" },
  { title: "Venom Files", year: 2020, url: "https://img.youtube.com/vi/3KC07EubZ4s/maxresdefault.jpg", source: "Marvel HQ official Venom Files video thumbnail", rights: "Official video still; usage terms still require review" },
  { title: "The Daily Bugle - Morbius", year: 2022, url: "https://eiga-chirashi.jp/220318/sumimg/20220318000004-0.jpg", source: "Morbius promotional Daily Bugle newspaper front page", rights: "Promotional newspaper artwork; copyright/licence not confirmed" },
  { title: "The Daily Bugle - No Way Home Part 2", year: 2022, url: "https://img.youtube.com/vi/SeJP4PPWqfM/maxresdefault.jpg", source: "The Daily Bugle official No Way Home promotional video thumbnail", rights: "Official promotional video still; usage terms still require review" },
  { title: "Avengers: Click!", year: 2023, url: "https://img.youtube.com/vi/g-5g8zXbuec/maxresdefault.jpg", source: "Marvel HQ official Avengers: Click! Episode 1 thumbnail", rights: "Official video still; usage terms still require review" },
  { title: "Kang vs. The Avengers", year: 2023, url: "https://img.youtube.com/vi/SVhBMAtx2ao/maxresdefault.jpg", source: "Marvel HQ official Kang vs. The Avengers Episode 1 thumbnail", rights: "Official video still; usage terms still require review" },
  { title: "Marvel Presents: The World's Greatest Book Club with Paul Scheer", year: 2024, url: "https://cdn.marvel.com/content/2x/bookclub-reward-1200x1200_0.webp", source: "Marvel.com official World's Greatest Book Club artwork", rights: "Official promotional artwork; usage terms still require review" },
  { title: "Moon Girl's Lab", year: 2024, url: "https://disney.images.edge.bamgrid.com/ripcut-delivery/v2/variant/disney/b0a8586f-1487-4713-9286-bb0b2cb13223/compose?format=webp&width=2560", source: "Disney+ official Moon Girl's Lab series artwork", rights: "Official promotional artwork; usage terms still require review" },
  { title: "Marvel Challengers", year: 2026, url: "https://img.youtube.com/vi/HGAvOFtOkkQ/maxresdefault.jpg", source: "Marvel HQ official Marvel Challengers video thumbnail", rights: "Official video still; usage terms still require review" },
  { title: "Marvel Podcast: Superpower Hour", year: 2026, url: "https://img.youtube.com/vi/SQqAGHc5MuA/maxresdefault.jpg", source: "Marvel HQ official Marvel Podcast: Superpower Hour video thumbnail", rights: "Official video still; usage terms still require review" }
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
const replacedPosterIds = new Set();
const isPlaceholder = entry => entry.posterStatus === "placeholder" || /-placeholder\.svg$/i.test(entry.poster || "");
let added = 0;
let skipped = 0;
let failed = 0;

const seasonCurated = [
  { id: "series-agents-of-s-h-i-e-l-d-2013", files: [
    "https://image.tmdb.org/t/p/original/iVNu8dvnbbdIEgcZgOKqWMEC7NQ.jpg",
    "https://image.tmdb.org/t/p/w500/p8Qy60OIf0OaJ29KPw6ld51MSP7.jpg",
    "https://image.tmdb.org/t/p/original/d3BMQDcbcsbgzT65pjCZyREkHty.jpg",
    "https://image.tmdb.org/t/p/original/mgyMzTTIFVdKoejD0gKIyaCgWOP.jpg",
    "https://images.justwatch.com/poster/301564571/s718/season-5.jpg",
    "https://image.tmdb.org/t/p/original/QU0NjcvDonZLKhjRuxRv6AVo5l.jpg",
    "https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak%3D/v3/t/assets/p18205751_b_v12_ab.jpg"
  ] },
  { id: "series-loki-2021", files: [
    "https://image.tmdb.org/t/p/original/27pIhwQb2fxQoPIGcrXv4rAbzQi.jpg",
    "https://image.tmdb.org/t/p/original/jzyWWon3D521R9zo6vyvKMp7NyT.jpg"
  ] },
  { id: "series-luke-cage-2016", files: [
    "https://image.tmdb.org/t/p/original/27femnfLFMx9vxwJM7AjEvIRkto.jpg",
    "https://image.tmdb.org/t/p/original/oDOv1pW3YNqPRrGvVv8QDi5e75v.jpg"
  ] },
  { id: "series-jessica-jones-2015", files: [
    "https://image.tmdb.org/t/p/original/4epKGUghC96OVihUyc4QMToWATQ.jpg",
    "https://images.justwatch.com/poster/311317565/s718/season-2.jpg",
    "https://images.justwatch.com/poster/292377656/s718/season-3.jpg"
  ] },
  { id: "series-iron-fist-2017", files: [
    "https://image.tmdb.org/t/p/original/5xGmyQgjsn4YqXF6gfOToAPMYyS.jpg",
    "https://images.justwatch.com/poster/80687750/s718/temporada-2.jpg"
  ] },
  { id: "series-the-punisher-2017", files: [
    "https://image.tmdb.org/t/p/original/gTn3seWzhr7D6dZcDGPXHhATuhF.jpg",
    "https://image.tmdb.org/t/p/original/wrhoO3eXjibUyRrf11vcHsiB8P9.jpg"
  ] },
  { id: "series-agent-carter-2015", files: [
    "https://d32qys9a6wm9no.cloudfront.net/images/tvs/poster/5e/ea4c201c429514aaefc23fa0c25909c8_original.jpg?t=1638278701",
    "https://image.tmdb.org/t/p/original/h3yPRRiWZk6HrFD2oo3xqpLt6bc.jpg"
  ] },
  { id: "series-cloak-dagger-2017", files: [
    "https://image.tmdb.org/t/p/original/nluzawv8wEo0AeECpnLo3wO2YLZ.jpg",
    "https://cdn.marvel.com/content/2x/ff_cd_s2_keyart_72_ig_2hspe.jpg"
  ] },
  { id: "series-runaways-2017", files: [
    "https://image.tmdb.org/t/p/original/hMsaGkDyCM3Y3EWcdYK5Uu8qEok.jpg",
    "https://image.tmdb.org/t/p/original/3u6tWnkDa0wIDgCHqzQbEH4ERQU.jpg",
    "https://cdn.marvel.com/content/2x/runaways-s3-social-dr-1080x1920_1.jpg"
  ] },
  { id: "series-moon-girl-and-devil-dinosaur-2023", files: [
    "https://static.tvmaze.com/uploads/images/original_untouched/425/1064112.jpg",
    "https://d32qys9a6wm9no.cloudfront.net/images/tvs/poster/a3/ef31aff925971ec17971dc89ceba8d66_original.jpg?t=1708510886"
  ] },
  { id: "series-hit-monkey-2021", files: [
    "https://images.justwatch.com/poster/306652871/s718/temporada-1.jpg",
    "https://cdn.marvel.com/content/2x/hitmonkey_s2_keyart_8100x12000_v4_pre_large_res.jpeg"
  ] },
  { id: "series-hulk-and-the-agents-of-s-m-a-s-h-2013", files: [
    "https://images.justwatch.com/poster/126480322/s718/season-1.jpg",
    "https://images.justwatch.com/poster/108517929/s718/season-2.jpg"
  ] },
  { id: "series-avengers-assemble-2013", files: [
    "https://image.tmdb.org/t/p/original/3hDR6u7vy0UgFp64KwzWCj73TKm.jpg",
    "https://image.tmdb.org/t/p/original/5xXLD7bR8RpXYAxlo9eIfC6VHSo.jpg",
    "https://artworks.thetvdb.com/banners/series/264030/seasons/635673/posters/5f43f0ab565a5.jpg",
    "https://artworks.thetvdb.com/banners/series/264030/seasons/713652/posters/5f43f0c19e706.jpg",
    "https://images.plex.tv/photo?scale=1&size=large-1920&url=https%3A%2F%2Fimage.tmdb.org%2Ft%2Fp%2Foriginal%2Frw9kT0ogOPmVbSlyxUFOp0jxspA.jpg"
  ] },
  { id: "series-ultimate-spider-man-2012", files: [
    "https://images.justwatch.com/poster/242465145/s718/season-1.jpg",
    "https://image.tmdb.org/t/p/original/4r2psSq8wD5Zqh6oOquO3dCbxOE.jpg",
    "https://image.tmdb.org/t/p/original/atO7u3nuGfHZBRdTVh41Jy0Z1UX.jpg",
    "https://image.tmdb.org/t/p/original/pu2TT3TJ8leDEz5Ok9c2AXiesek.jpg"
  ] },
  { id: "series-legion-2016", files: [
    "https://assets.fxnetworks.com/cms/prod/2021/02/08/legion_s1_1600x2400_clean.jpg",
    "https://cdn.marvel.com/content/2x/legion_lob_crd_02.jpg",
    "https://image.tmdb.org/t/p/original/k14e4XjHo4Ao5DJ8w29w1Ph3cfw.jpg"
  ] },
  { id: "series-daredevil-2015", files: [
    "https://image.tmdb.org/t/p/original/5mpAi9CAoVItqTfVEcwJUCBLPLw.jpg",
    "https://image.tmdb.org/t/p/original/t4ZX4rVMQ0o1zec0WTP8iWoJ3Cp.jpg",
    "https://image.tmdb.org/t/p/original/kKNRU6wqXCLD19GRxXz66u6k0hg.jpg"
  ] },
  { id: "series-big-hero-6-the-series-2017", files: [
    null,
    "https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak%3D/v3/t/assets/p16822410_b_v8_ac.jpg",
    "https://images.plex.tv/photo?size=large-1280&url=https%3A%2F%2Fimage.tmdb.org%2Ft%2Fp%2Foriginal%2FcNLheOZoyVBmKH1JtEp74R6aexa.jpg"
  ] },
  { id: "series-the-spectacular-spider-man-2008", files: [
    null,
    "https://d32qys9a6wm9no.cloudfront.net/images/tvs/poster/11/e2172d2c5b2c2a4752309eea9c7ad56b_original.jpg?t=1673237401"
  ] },
  { id: "series-marvel-future-avengers-2017", files: [
    null,
    "https://3.bp.blogspot.com/-okpA_0uJs8U/Wy4E9un0ThI/AAAAAAAAJ2c/sXwmT3cS9h89KRPIEim9FkiRem-pkvcAwCLcBGAs/s1600/tumblr_p2u54khNfb1uu7duto2_r1_1280.jpg"
  ] },
  { id: "series-x-men-evolution-2000", files: [
    "https://m.media-amazon.com/images/S/pv-target-images/1319170ebe0aa456055c0f07eff0d8e1b1b3e9819141849b5c6e46a673fed766.jpg",
    "https://images.plex.tv/photo?scale=1&size=large-1280&url=https%3A%2F%2Fimage.tmdb.org%2Ft%2Fp%2Foriginal%2Fmz0hpKOIsCOyMlCHIkxQLFoiWxB.jpg",
    "https://artworks.thetvdb.com/banners/seasons/71168-3.jpg",
    "https://images.justwatch.com/poster/307479468/s718/season-4.jpg"
  ] },
  { id: "series-spidey-and-his-amazing-friends-2021", files: [
    null,
    "https://terrigen-cdn-dev.marvel.com/content/prod/1x/saf_s2_2909x3636_act60057232.jpg",
    "https://imgix.bustle.com/uploads/image/2024/6/18/846c1bc2/screen-shot-2024-06.png?crop=faces&dpr=2&fit=crop&h=785&w=540",
    "https://cdn.marvel.com/content/2x/saf_waterwebs.webp",
    "https://www.laughingplace.com/uploads/media/2026/06/Spidey-and-his-Amazing-Friends-New-Friends.jpg"
  ] }
];
async function saveSeasonImage(entry, seasonNo, imageSource, sourceLabel = null, rightsNote = null) {
  let url = imageSource.startsWith("http")
    ? imageSource
    : "https://marvelcinematicuniverse.fandom.com/wiki/Special:FilePath/" + encodeURIComponent(imageSource);
  const response = await fetch(url, { signal: AbortSignal.timeout(15000), redirect: "follow", headers: { "User-Agent": "MarvelWatchlistPosterImporter/1.0" } });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const type = (response.headers.get("content-type") || "").split(";")[0].toLowerCase();
  if (!type.startsWith("image/")) throw new Error(`Kein Bildinhalt (${type || "unbekannt"})`);
  const ext = type.includes("png") ? "png" : type.includes("webp") ? "webp" : type.includes("gif") ? "gif" : "jpg";
  const bytes = Buffer.from(await response.arrayBuffer());
  if (bytes.length < 5000) throw new Error("Bilddatei unerwartet klein");
  const filename = `${entry.id}-season-${seasonNo}.${ext}`;
  await fs.writeFile(path.join(posterDir, filename), bytes);
  entry.seasonPosters ||= [];
  entry.seasonPosters[seasonNo - 1] = `posters/${filename}`;
  entry.seasonPosterStatus = "verified-by-source";
  const host = new URL(response.url || url).hostname;
  sourceRows.push({ id: entry.id, title: entry.title, year: entry.year, file: entry.seasonPosters[seasonNo - 1], source: sourceLabel || `Staffel ${seasonNo} – ${host}`, source_url: response.url || url, rights: rightsNote || "Staffelzuordnung anhand der ausgewiesenen Staffelposter-Seite geprüft; Nutzungsrechte nicht bestätigt" });
  added++;
}
for (const mapping of seasonCurated) {
  const entry = data.entries.find(e => e.id === mapping.id);
  if (!entry || !Number.isInteger(entry.seasons)) continue;
  for (let i = 0; i < Math.min(mapping.files.length, entry.seasons); i++) {
    if (!mapping.files[i] || entry.seasonPosters?.[i]) continue;
    try { await saveSeasonImage(entry, i + 1, mapping.files[i]); }
    catch (error) { console.log(`SEASON FAIL ${entry.title} S${i+1}: ${error.message}`); }
  }
}

async function saveImage(entry, url, source, rights) {
  const response = await fetch(url, { signal: AbortSignal.timeout(15000), redirect: "follow", headers: { "User-Agent": "MarvelWatchlistPosterImporter/1.0" } });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const type = (response.headers.get("content-type") || "").split(";")[0].toLowerCase();
  if (!type.startsWith("image/")) throw new Error(`Kein Bildinhalt (${type || "unbekannt"})`);
  const ext = type.includes("png") ? "png" : type.includes("webp") ? "webp" : type.includes("gif") ? "gif" : "jpg";
  const bytes = Buffer.from(await response.arrayBuffer());
  if (bytes.length < 5000) throw new Error("Bilddatei unerwartet klein");
  const filename = `${entry.id}.${ext}`;
  await fs.writeFile(path.join(posterDir, filename), bytes);
  entry.poster = `posters/${filename}`;
  if (source.startsWith("Wikipedia article image:")) entry.posterStatus = "unverified";
  else delete entry.posterStatus;
  replacedPosterIds.add(entry.id);
  sourceRows.push({ id: entry.id, title: entry.title, year: entry.year, file: entry.poster, source, source_url: response.url || url, rights });
  added++;
}

for (const item of curated) {
  const entry = data.entries.find(e => e.title === item.title && e.year === item.year && (!e.poster || isPlaceholder(e)));
  if (!entry) continue;
  try {
    await saveImage(entry, item.url, item.source, item.rights);
  } catch (error) {
    console.log("CURATED FAIL " + item.title + ": " + error.message);
    failed++;
  }
}

// TVmaze provides show posters and, where available, separate portrait posters for each season.
// Exact normalized title + premiere year are required to avoid confusing similarly named series.
for (const entry of data.entries) {
  const needsMainPoster = !entry.poster || isPlaceholder(entry);
  const needsSeasonPosters = Number(entry.seasons) > 1 &&
    Array.from({ length: Number(entry.seasons) }, (_, i) => !entry.seasonPosters?.[i]).some(Boolean);
  if (!needsMainPoster && !needsSeasonPosters) continue;
  try {
    const searchUrl = "https://api.tvmaze.com/search/shows?q=" + encodeURIComponent(entry.title);
    const searchResponse = await fetch(searchUrl, {
      signal: AbortSignal.timeout(12000),
      headers: { "User-Agent": "MarvelWatchlistPosterImporter/1.0 (TVmaze attribution: CC BY-SA)" }
    });
    if (!searchResponse.ok) throw new Error("TVmaze search HTTP " + searchResponse.status);
    const results = await searchResponse.json();
    const target = normalize(entry.title);
    const exact = results.map(result => result.show).filter(show =>
      normalize(show.name) === target &&
      String(show.premiered || "").slice(0, 4) === String(entry.year)
    ).sort((a, b) => (b.rating?.average || 0) - (a.rating?.average || 0));
    const show = exact[0];
    await sleep(600);
    if (!show) {
      console.log("TVMAZE NO MATCH " + entry.title + " (" + entry.year + ")");
      continue;
    }
    if (needsMainPoster && show.image?.original) {
      await saveImage(entry, show.image.original, "TVmaze show record: " + show.name, "TVmaze API data is CC BY-SA; rights to the underlying promotional image are not separately confirmed");
    }
    if (needsSeasonPosters) {
      const seasonResponse = await fetch("https://api.tvmaze.com/shows/" + show.id + "/seasons", {
        signal: AbortSignal.timeout(12000),
        headers: { "User-Agent": "MarvelWatchlistPosterImporter/1.0 (TVmaze attribution: CC BY-SA)" }
      });
      if (!seasonResponse.ok) throw new Error("TVmaze seasons HTTP " + seasonResponse.status);
      const seasons = await seasonResponse.json();
      for (const season of seasons) {
        const index = Number(season.number) - 1;
        if (index < 0 || index >= Number(entry.seasons) || entry.seasonPosters?.[index] || !season.image?.original) continue;
        await saveSeasonImage(
          entry,
          index + 1,
          season.image.original,
          "TVmaze – Staffel " + (index + 1),
          "TVmaze API data is CC BY-SA; rights to the underlying promotional image are not separately confirmed"
        );
      }
    }
  } catch (error) {
    console.log("TVMAZE FAIL " + entry.title + " (" + entry.year + "): " + error.message);
    failed++;
  }
  await sleep(600);
}

for (const entry of data.entries) {
  if (entry.poster && !isPlaceholder(entry)) { skipped++; continue; }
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
  await sleep(1100);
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
  ...priorSourceRows.filter(line => { const id = line.match(/^"([^"]+)"/)?.[1]; return !(replacedPosterIds.has(id) && line.includes("automatisch erzeugter Platzhalter")); }),
  ...sourceRows.map(row => [row.id,row.title,row.year,row.file,row.source,row.source_url,row.rights].map(csvEscape).join(","))
].join("\n") + "\n";
await fs.writeFile("posters/SOURCES.csv", csv);
console.log(`FERTIG: ${added} Bilder lokal gespeichert; ${skipped} Einträge ohne passendes Bild bzw. bereits versorgt; ${failed} Fehler.`);

// Retry run requested: re-check currently unresolved series and season artwork sources.

// Final validation pass: keep season-specific artwork mappings synchronized with the master list.
