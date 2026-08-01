/**
 * URL-safe key for a category or subcategory name. Accents are stripped so the
 * nav can hardcode `a-la-carte` and still match "À la carte" coming from the
 * database.
 */
export function slugify(value: string) {
  return value
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
