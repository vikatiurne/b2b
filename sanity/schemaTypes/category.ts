import { defineField, defineType } from 'sanity'

export const categoryType = defineType({
  name: 'category',
  title: 'Категорії продукції',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Назва (UA)',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'title_en',
      title: 'Назва (EN)',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'title_de',
      title: 'Назва (DE)',
      type: 'string',
    }),
    defineField({
      name: 'title_pl',
      title: 'Назва (PL)',
      type: 'string',
    }),
    defineField({
      name: 'slug',
      title: 'URL шлях (Slug)',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'order',
      title: 'Порядок сортування',
      type: 'number',
      description: 'Число для визначення черговості (1, 2, 3...)',
    }),
  ],
})