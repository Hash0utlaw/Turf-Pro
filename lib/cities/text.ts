/** Puts "a" or "an" before a town or region name: "a Charlotte", "an Indian Trail". */
export function withArticle(name: string) {
  return `${/^[aeiou]/i.test(name) ? "an" : "a"} ${name}`
}
