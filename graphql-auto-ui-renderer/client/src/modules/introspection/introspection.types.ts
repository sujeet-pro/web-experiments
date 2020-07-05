import { GraphQLSchema } from 'graphql'

export type IntrospectionContextValue = {
  schema: GraphQLSchema
  printableSchema?: string
  methodMapper: Record<string, EntityMethodMapper>
}

export type EntityMethodMapper = {
  name: string
  findById?: string
  search?: string
  findAll?: string
  deleteById?: string
  updateById?: string
  create?: string
}

export type MethodType = {
  name: string
  type: 'Query' | 'Mutation'
  outputNamedType: string
}
