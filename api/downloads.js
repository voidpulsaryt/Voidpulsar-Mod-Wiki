// Download counts for the three mods from the CurseForge API, for the front page.
//
// Needs CF_API_KEY set in the Vercel project (Settings > Environment Variables). Get a key at
// https://console.curseforge.com/. Without one this answers {} and the site shows no counts.
// Vercel's edge keeps each answer for an hour, so CurseForge is asked at most about once an hour.

const MODS = {
  shopfront: "shopfront",
  townhall: "townhall",
  charter: "charter-towns-nations-claims-mail",
};

module.exports = async (req, res) => {
  const key = process.env.CF_API_KEY;
  if (!key) {
    res.setHeader("Cache-Control", "s-maxage=600");
    return res.status(200).json({});   // no key: no counts, and no error in visitors' consoles
  }
  const counts = {};
  await Promise.all(Object.entries(MODS).map(async ([id, slug]) => {
    try {
      const url = `https://api.curseforge.com/v1/mods/search?gameId=432&classId=6&slug=${encodeURIComponent(slug)}`;
      const r = await fetch(url, { headers: { "x-api-key": key, accept: "application/json" } });
      if (!r.ok) return;
      const found = (await r.json()).data?.find((m) => m.slug === slug);
      if (found) counts[id] = found.downloadCount;
    } catch { /* leave this one out */ }
  }));
  res.setHeader("Cache-Control", "s-maxage=3600, stale-while-revalidate=86400");
  return res.status(200).json(counts);
};
