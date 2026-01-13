import { createLocalizedField, type LocalizedField } from "../shared/locale";

export type AllowedCategories = "pvc" | "alum" | "wood";

export interface CategoryItem {
  _id: string;
  _type: "softline82Query";
  title: LocalizedField<string>;
  systemId: AllowedCategories;
  slug: string;
  order?: number;
  _createdAt?: string;
  _updatedAt?: string;
  _rev?: string;
}

export type CategoryItems = CategoryItem[];

export type CategoryQueryResult = CategoryItem[];

export function transformCategoryItem(data: Record<string, any>): CategoryItem {
  return {
    _id: data._id,
    _type: data._type || "categoriesQuery",
    title: createLocalizedField(data, "title"),
    systemId: data.systemId,
    slug: data.slug,
    order: data.order,
    _createdAt: data._createdAt,
    _updatedAt: data._updatedAt,
    _rev: data._rev,
  };
}

export function transformCategoryData(
  dataArray: Record<string, any>[]
): CategoryItem[] {
  return dataArray.map(transformCategoryItem);
}
