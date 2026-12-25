function entry(slug, title, ko, ...otherNames) {
  return { slug, title, ko, aliases: [title, ko, ...otherNames] };
}

export const guides = [
  entry("des", "Double eyelid surgery", "쌍꺼풀 수술",
    "Double eyelid", "DES", "Double eyelid surgery (DES)", "쌍꺼풀", "쌍수"),
  entry("des-revision", "Double eyelid revision", "쌍꺼풀 재수술",
    "DES revision", "Revision DES", "Revision double eyelid surgery",
    "Double eyelid surgery revision", "쌍수 재수술"),
  entry("rhinoplasty", "Rhinoplasty", "코성형",
    "Nose job", "Nose surgery", "코 수술"),
  entry("rhinoplasty-revision", "Revision rhinoplasty", "코 재수술",
    "Rhinoplasty revision", "Revision nose job", "Nose job revision", "코성형 재수술"),
];

const normalize = name => name.normalize("NFKC").toLowerCase().replace(/[\s\p{Dash_Punctuation}]+/gu, "");

export function search(query) {
  if (!query.trim()) return guides.map(guide => ({ guide, matched: "" }));
  const key = normalize(query);
  if (!key) return [];

  const exact = [];
  const suggestions = [];
  for (const guide of guides) {
    const alias = guide.aliases.find(name => normalize(name) === key);
    if (alias) exact.push({ guide, matched: alias });
    // Korean puts the revision term after the procedure, e.g. 코 재수술.
    const prefix = "재수술".startsWith(key) && guide.ko.endsWith("재수술")
      ? guide.ko
      : guide.aliases.find(name => normalize(name).startsWith(key));
    if (prefix) suggestions.push({ guide, matched: prefix });
  }
  return exact.length ? exact : suggestions;
}
