export enum DocsTabEnum {
  QUERY = 'QUERY',
  MUTATION = 'MUTATION',
  OBJECT = 'OBJECT',
  INPUT_OBJECT = 'INPUT_OBJECT',
  ENUM = 'ENUM',
  SCALER = 'SCALER',
  DIRECTIVE = 'DIRECTIVE',
  UNION = 'UNION',
  INTERFACE = 'INTERFACE',
}

export const GRAPHQL_SYSTEM_SCALERS = new Set([
  'ID',
  'Boolean',
  'Float',
  'Int',
  'String',
])
