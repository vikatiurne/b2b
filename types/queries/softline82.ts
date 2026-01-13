import { createLocalizedField, Locale, type LocalizedField } from '../shared/locale';
import type { SanityImage } from '../shared/sanity';

export interface Characteristic {
  icon?: string;
  name: Partial<Record<Locale, string>> & { ua: string };
  value: Partial<Record<Locale, string>> & { ua: string };
  unit?: string;
}

export interface Softline82Item {
  _id: string;
  _type: 'softline82Query';
  title: LocalizedField<string>;
  description?: LocalizedField<string>;
  characteristics?:  Characteristic[];
  image?: SanityImage;
  order?: number;
  _createdAt?: string;
  _updatedAt?: string;
  _rev?: string;
}


export type Softline82Items = Softline82Item[];


export type Softline82QueryResult = Softline82Item[];


export function transformSoftline82Item(
  data: Record<string, any>
): Softline82Item {
  return {
    _id: data._id,
    _type: data._type || 'softline82Query',
    title: createLocalizedField(data, 'title'),
    description: data.description 
      ? createLocalizedField(data, 'description')
      : undefined,
    characteristics:  data.characteristics?.map(transformCharacteristic),
    image: data.image,
    order: data.order,
    _createdAt: data._createdAt,
    _updatedAt: data._updatedAt,
    _rev: data._rev,
  };
}

export function transformSoftline82Data(
  dataArray: Record<string, any>[]
): Softline82Item[] {
  return dataArray.map(transformSoftline82Item);
}

export function transformCharacteristic(
  data: Record<string, any>
): Characteristic {
  return {
    icon: data.icon || undefined,
    name: createLocalizedField(data, 'name'),
    value: createLocalizedField(data, 'value'),
    unit: data.unit || undefined,
  };
}