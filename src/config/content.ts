import { getCollection, type CollectionEntry } from "astro:content";

type Section = "writing" | "projects" | "research";

function publicationTime(entry: CollectionEntry<Section>) {
  if (entry.collection !== "writing") return NaN;
  const { pubDate } = entry.data;
  return pubDate instanceof Date ? pubDate.getTime()
    : pubDate === undefined ? NaN : Date.parse(pubDate);
}

export async function visibleEntries<S extends Section>(section: S) {
  const entries = await getCollection(section);
  const visible = entries
    .filter(entry => import.meta.env.DEV || !entry.data.draft)
    .map(entry => ({
      entry,
      unpublished: entry.data.draft,
      date: publicationTime(entry),
    }));

  if (section === "writing") {
    visible.sort((a, b) => (b.date || 0) - (a.date || 0));
  }
  return visible;
}

export async function detailPaths(section: "writing") {
  const entries = await visibleEntries(section);
  return entries.map(({ entry, unpublished, date }) => ({
    params: { id: entry.id },
    props: { entry, unpublished, date },
  }));
}
