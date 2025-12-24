export default {
  name: 'certificate',
  title: 'Сертифікати',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Назва сертифікату (UA)',
      type: 'string',
    },
    {
      name: 'title_en',
      title: 'Назва сертифікату (EN)',
      type: 'string',
    },
    {
      name: 'title_de',
      title: 'Назва сертифікату (DE)',
      type: 'string',
    },
    {
      name: 'title_pl',
      title: 'Назва сертифікату (PL)',
      type: 'string',
    },
    {
      name: 'image',
      title: 'Зображення сертифікату',
      type: 'image',
      options: {
        hotspot: true, 
      },
    },
    {
      name: 'order',
      title: 'Порядок відображення',
      type: 'number',
    },
  ],
};