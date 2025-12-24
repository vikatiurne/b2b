import { groq } from "next-sanity";

export const categoriesQuery = groq`*[_type == "category"] | order(order asc) {
  title,
  title_en,
  "href": slug.current
}`;