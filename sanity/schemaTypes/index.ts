import { type SchemaTypeDefinition } from 'sanity'
import { categorySchema } from './category'
import certificate from './certificate'
import { softline82Schema } from './softline-82'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [categorySchema, softline82Schema, certificate],
}
