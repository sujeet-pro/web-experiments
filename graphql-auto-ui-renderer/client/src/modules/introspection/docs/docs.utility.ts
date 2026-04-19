import {
  GraphQLField,
  GraphQLNamedType,
  GraphQLObjectType,
  isEnumType,
  isInputObjectType,
  isInterfaceType,
  isObjectType,
  isScalarType,
  isUnionType,
} from 'graphql'
import { TypeMap } from 'graphql/type/schema'
import { DocsTabEnum, GRAPHQL_SYSTEM_SCALERS } from './docs.constants'

type TFilterMethod = (type: GraphQLNamedType) => boolean

const isSystemType = (type: GraphQLNamedType): boolean => {
  if (type.name.startsWith('__')) return true
  if (isScalarType(type) && GRAPHQL_SYSTEM_SCALERS.has(type.name)) {
    return true
  }
  return false
}

const getFilterMethod = (tab: DocsTabEnum): TFilterMethod => {
  switch (tab) {
    case DocsTabEnum.ENUM:
      return isEnumType
    case DocsTabEnum.INPUT_OBJECT:
      return isInputObjectType
    case DocsTabEnum.INTERFACE:
      return isInterfaceType
    case DocsTabEnum.OBJECT:
      return isObjectType
    case DocsTabEnum.SCALER:
      return isScalarType
    case DocsTabEnum.UNION:
      return isUnionType
    default:
      return () => true
  }
}

export const getFilteredFields = (
  type: null | undefined | GraphQLObjectType<any, any>,
  ignoreFields: string[] = [],
): GraphQLField<any, any>[] => {
  if (type) {
    return Object.values(type.getFields()).filter(
      (field) => !ignoreFields.includes(field.name),
    )
  }
  return []
}

export const getTypes = (
  typeMap: TypeMap,
  tab: DocsTabEnum,
  showSystem: boolean,
  ignoreTypes: (string | undefined)[] = [],
) => {
  const filter = getFilterMethod(tab)
  return Object.values(typeMap).filter(
    (type) =>
      filter(type) &&
      (showSystem || (!isSystemType(type) && !ignoreTypes.includes(type.name))),
  )
}
