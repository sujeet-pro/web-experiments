import { gql, useQuery } from '@apollo/client'
import {
  buildClientSchema,
  getIntrospectionQuery,
  GraphQLSchema,
  IntrospectionQuery,
  printSchema,
} from 'graphql'
import { Button, Result } from 'antd'
import React, { FC, createContext, useMemo, useState, useEffect } from 'react'
import FullScreenLoader from '../../components/full-screen-loader/full-screen-loader.component'
import {
  EntityMethodMapper,
  IntrospectionContextValue,
} from './introspection.types'

import { generateEntityMethodMapper } from './introspection.utility'

const defaultContextValue: IntrospectionContextValue = {
  schema: new GraphQLSchema({}),
  methodMapper: {},
}

const IntrospectionContext = createContext<IntrospectionContextValue>(
  defaultContextValue,
)

export const IntrospectionContextProvider: FC<{}> = ({ children }) => {
  const [schema, setSchema] = useState<GraphQLSchema>(
    defaultContextValue.schema,
  )
  const [printableSchema, setPrintableSchema] = useState<undefined | string>()
  const [methodMapper, setMethodMapper] = useState<
    Record<string, EntityMethodMapper>
  >({})
  const introspectionQuery = getIntrospectionQuery()
  const { data, error, refetch } = useQuery<IntrospectionQuery>(
    gql(introspectionQuery),
  )
  const contextValue: IntrospectionContextValue = useMemo(
    () => ({ schema, printableSchema, methodMapper }),
    [schema, printableSchema, methodMapper],
  )

  useEffect(() => {
    if (data) {
      const clientSchema = buildClientSchema(data)
      setSchema(clientSchema)
      setPrintableSchema(printSchema(clientSchema))
      setMethodMapper(generateEntityMethodMapper(clientSchema))
    }
  }, [data])

  if (error) {
    return (
      <Result
        status="500"
        title="Could not fetch Introspection details"
        subTitle="Please try reloading, if the problem persists. Please check your graphql server."
        extra={
          <Button type="primary" onClick={refetch}>
            Reload
          </Button>
        }
      />
    )
  }
  if (!schema) {
    return <FullScreenLoader title="Loading introspection data ..." />
  }
  return (
    <IntrospectionContext.Provider value={contextValue}>
      {children}
    </IntrospectionContext.Provider>
  )
}

export default IntrospectionContext
