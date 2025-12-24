import { type SchemaTypeDefinition } from 'sanity'
import { categoryType } from './category'
import certificate from './certificate'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [categoryType, certificate],
}
