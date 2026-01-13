import { defineField, defineType } from "sanity";

export const categorySchema = defineType({
  name: "category",
  title: "Категорії продукції",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Назва (UA)",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "title_en",
      title: "Назва (EN)",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "title_de",
      title: "Назва (DE)",
      type: "string",
    }),
    defineField({
      name: "title_pl",
      title: "Назва (PL)",
      type: "string",
    }),

    defineField({
      name: "systemId",
      title: "Системний ідентифікатор",
      description: "Технічне поле для роутингу (не змінювати!)",
      type: "string",
      options: {
        list: [
          { title: "ПВХ системи", value: "pvc" },
          { title: "Алюмінієві системи", value: "alum" },
          { title: "Дерев'яні системи", value: "wood" },
        ],
      },
      validation: (Rule) => Rule.required(),
      hidden: ({ currentUser }) => {
        const isAdmin = currentUser?.roles?.some(
          (role) => role.name === "administrator"
        );
        return !isAdmin;
      },
      initialValue: "pvc",
    }),

    defineField({
      name: "slug",
      title: "URL шлях (Slug)",
      type: "slug",
      options: {
        source: "title",
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
      readOnly: ({ currentUser }) => {
        const isAdmin = currentUser?.roles?.some(
          (role) => role.name === "administrator"
        );
        return !isAdmin;
      },
    }),

    defineField({
      name: "order",
      title: "Порядок сортування",
      type: "number",
      description: "Число для визначення черговості (1, 2, 3...)",
    }),
  ],

  preview: {
    select: {
      title: "title",
      systemId: "systemId",
    },
    prepare({ title, systemId }) {
      return {
        title: title,
        subtitle: systemId ? `ID: ${systemId}` : "",
      };
    },
  },
});
