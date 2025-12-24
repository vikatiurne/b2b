import { type SchemaTypeDefinition } from 'sanity'
import { categoryType } from './category'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [categoryType],
}
