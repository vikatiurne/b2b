import { defineField, defineType } from "sanity";

export const softline82Schema = defineType({
  name: "softline82",
  title: "Softline 82",
  type: "document",
  fields: [

    defineField({
      name: "title",
      title: "Заголовок (UA)",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "title_en",
      title: "Заголовок (EN)",
      type: "string",
    }),
    defineField({
      name: "title_de",
      title: "Заголовок (DE)",
      type: "string",
    }),
    defineField({
      name: "title_pl",
      title: "Заголовок (PL)",
      type: "string",
    }),


    defineField({
      name: "description",
      title: "Опис (UA)",
      type: "text",
      rows: 6,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "description_en",
      title: "Опис (EN)",
      type: "text",
      rows: 6,
    }),
    defineField({
      name: "description_de",
      title: "Опис (DE)",
      type: "text",
      rows: 6,
    }),
    defineField({
      name: "description_pl",
      title: "Опис (PL)",
      type: "text",
      rows: 6,
    }),

    defineField({
      name: "characteristics",
      title: "Характеристики",
      type: "array",
      of: [
        {
          type: "object",
          name: "characteristicItem",
          fields: [
            defineField({
              name: "name",
              title: "Назва (UA)",
              type: "string",
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "name_en",
              title: "Назва (EN)",
              type: "string",
            }),
            defineField({
              name: "name_de",
              title: "Назва (DE)",
              type: "string",
            }),
            defineField({
              name: "name_pl",
              title: "Назва (PL)",
              type: "string",
            }),
            defineField({
              name: "value",
              title: "Значення",
              type: "string",
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "value_en",
              title: "Значення (EN)",
              type: "string",
            }),
            defineField({
              name: "value_de",
              title: "Значення (DE)",
              type: "string",
            }),
            defineField({
              name: "value_pl",
              title: "Значення (PL)",
              type: "string",
            }),
            defineField({
              name: "unit",
              title: "Одиниця виміру",
              type: "string",
              description: "мм, кг, Вт/м²К, дБ и т.д.",
            }),
            defineField({
              name: "icon",
              title: "Іконка",
              type: "string",
              options: {
                list: [
                  { title: "📐 Розміри", value: "ruler" },
                  { title: "🔥 Тепло", value: "thermal" },
                  { title: "🔇 Звук", value: "sound" },
                  { title: "🛡️ Безпека", value: "shield" },
                  { title: "⚙️ Фурнітура", value: "gear" },
                  { title: "🎨 Колір", value: "palette" },
                ],
              },
            }),
          ],
          preview: {
            select: {
              title: "name",
              subtitle: "value",
            },
            prepare({ title, subtitle }) {
              return {
                title: title || "Характеристика",
                subtitle: `${subtitle || ""}`,
              };
            },
          },
        },
      ],
    }),


    defineField({
      name: "image",
      title: "Зображення",
      type: "image",
      options: {
        hotspot: true,
      },
    }),


    defineField({
      name: "order",
      title: "Порядок",
      type: "number",
      description: "Для сортування (менше число = вище)",
    }),
  ],

  preview: {
    select: {
      title: "title",
      media: "image",
      characteristicsCount: "characteristics",
    },
    prepare({ title, media, characteristicsCount }) {
      return {
        title: title || "Softline 82",
        subtitle: `Характеристик: ${characteristicsCount?.length || 0}`,
        media: media,
      };
    },
  },
});