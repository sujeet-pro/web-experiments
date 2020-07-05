import {
  getNamedType,
  GraphQLArgument,
  GraphQLNamedType,
  GraphQLOutputType,
  GraphQLSchema,
  GraphQLType,
  isObjectType,
} from 'graphql'
import { EntityMethodMapper, MethodType } from './introspection.types'

const isTypeInArgs = (
  args: GraphQLArgument[],
  type: GraphQLNamedType,
): boolean => {
  return args.some((arg) => getNamedType(arg.type).name === type.name)
}
const isTypeInOutput = (
  output: GraphQLOutputType,
  type: GraphQLNamedType,
): boolean => {
  return getNamedType(output).name === type.name
}

const getQueriesFromSchema = (schema: GraphQLSchema) => {
  const queryType = schema.getQueryType()
  if (queryType) {
    return Object.values(queryType.getFields())
  }
  return []
}
const getMutationsFromSchema = (schema: GraphQLSchema) => {
  const mutationType = schema.getMutationType()
  if (mutationType) {
    return Object.values(mutationType.getFields())
  }
  return []
}

export const generateEntityMethodMapper = (
  schema: GraphQLSchema,
): Record<string, EntityMethodMapper> => {
  const methodMapper: Record<string, EntityMethodMapper> = {}
  const queries = schema.getQueryType()?.getFields() || {}
  const mutation = schema.getMutationType()?.getFields() || {}
  Object.values(schema.getTypeMap()).forEach((type) => {
    if (!isObjectType(type)) {
      return
    }
    const name = type.name
    const mapper: EntityMethodMapper = { name }
    let toIncludeFlag = false
    if (queries[`search${name}`]) {
      mapper.search = `search${name}`
      toIncludeFlag = true
    }
    if (queries[`findAll${name}s`]) {
      mapper.findAll = `findAll${name}s`
      toIncludeFlag = true
    }
    if (queries[`find${name}ById`]) {
      mapper.findById = `find${name}ById`
      toIncludeFlag = true
    }
    if (mutation[`create${name}`]) {
      mapper.create = `create${name}`
      toIncludeFlag = true
    }
    if (mutation[`update${name}ById`]) {
      mapper.updateById = `update${name}ById`
      toIncludeFlag = true
    }
    if (mutation[`delete${name}ById`]) {
      mapper.deleteById = `delete${name}ById`
      toIncludeFlag = true
    }
    if (toIncludeFlag) {
      methodMapper[name] = mapper
    }
  })
  return methodMapper
}

export const getRelatedMethodsForType = (
  schema: GraphQLSchema,
  type: GraphQLType,
) => {
  const inQueryArgs: string[] = []
  const inQueryOutput: string[] = []
  const inMutationArgs: string[] = []
  const inMutationOutput: string[] = []

  const namedType = getNamedType(type)
  for (let query of getQueriesFromSchema(schema)) {
    if (isTypeInArgs(query.args, namedType)) {
      inQueryArgs.push(query.name)
    }
    if (isTypeInOutput(query.type, namedType)) {
      inQueryOutput.push(query.name)
    }
  }
  for (let mutation of getMutationsFromSchema(schema)) {
    if (isTypeInArgs(mutation.args, namedType)) {
      inMutationArgs.push(mutation.name)
    }
    if (isTypeInOutput(mutation.type, namedType)) {
      inMutationOutput.push(mutation.name)
    }
  }
  return { inQueryOutput, inQueryArgs, inMutationOutput, inMutationArgs }
}

export const getAllMethods = (schema: GraphQLSchema): MethodType[] => {
  const methods: MethodType[] = []

  for (let query of getQueriesFromSchema(schema)) {
    methods.push({
      name: query.name,
      type: 'Query',
      outputNamedType: getNamedType(query.type).name,
    })
  }
  for (let query of getMutationsFromSchema(schema)) {
    methods.push({
      name: query.name,
      type: 'Mutation',
      outputNamedType: getNamedType(query.type).name,
    })
  }

  return methods
}
