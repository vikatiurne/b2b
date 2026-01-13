import { groq } from "next-sanity";

export const allCategoriesQuery =  groq`*[_type == "category"] | order(order asc) {title, title_en, title_de, title_pl, "href": slug.current}`;

export const categoriesQuery = groq`*[_type == "category" && systemId == $systemId][0]{_id, title, title_en, title_de, title_pl, systemId, slug, order}`;

export const certificatesQuery = groq`*[_type == "certificate"] | order(order asc) {_id, title, title_en, title_de, title_pl, image}`;

export const softline82Query = groq`*[_type == "softline82"] | order(order asc)[0] {_id, title, title_en, title_de, title_pl, description, description_en, description_de, description_pl, image, order,  characteristics[] {
    name, name_en, name_de, name_pl, value, value_en, value_de, value_pl, unit, icon},}`;