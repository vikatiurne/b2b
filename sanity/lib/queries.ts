import { groq } from "next-sanity";

export const categoriesQuery = groq`*[_type == "category"] | order(order asc) {
  title,
  title_en,
  title_de,
  title_pl,
  "href": slug.current
}`;

export const certificatesQuery = groq`*[_type == "certificate"] | order(order asc) {
  _id,
  title,
  title_en,
  title_de,
  title_pl,
  image
}`;