import { MutationOptions, QueryLazyOptions } from '@apollo/client'
import { Alert, Spin, Tabs } from 'antd'
import {
  getNullableType,
  GraphQLArgument,
  GraphQLField,
  isScalarType,
} from 'graphql'
import { GraphqlCodeBlock } from 'graphql-syntax-highlighter-react'
import React, { FC, useCallback, useEffect, useMemo } from 'react'
import ReactJson from 'react-json-view'
import { useLocation } from 'react-router-dom'
import { useTabSync } from '../../common/tab-sync.hook'
import PrimitiveRead from '../../primitives/primitive-read.component'
import ArgsCollector from './args-collector.component'

export type ExecutionRendererProps = {
  method: 'query' | 'mutation'
  data: any
  loading: boolean
  called: boolean
  error: any
  field: GraphQLField<any, any>
  execute: (options?: QueryLazyOptions<any> | MutationOptions) => void
  queryBody: string
  geekMode: boolean
}

const getArgsStateFromParams = (
  args: GraphQLArgument[],
  queryParam: URLSearchParams,
) => {
  const defaultState: Record<string, any> = {}
  args.forEach((arg) => {
    if (
      isScalarType(getNullableType(arg.type)) &&
      (queryParam.get(arg.name) || arg.defaultValue)
    ) {
      defaultState[arg.name] = queryParam.get(arg.name) || arg.defaultValue
    }
  })
  return defaultState
}

const { TabPane } = Tabs
const ExecutionRenderer: FC<ExecutionRendererProps> = ({
  method,
  data,
  loading,
  called,
  error,
  field,
  execute,
  queryBody,
  geekMode,
}) => {
  const [tab, updateTab] = useTabSync('Renderer')
  const { search } = useLocation()
  const onArgsSubmit = useCallback(
    (args) => {
      execute({
        variables: args,
      })
    },
    [execute],
  )
  const argsParams = useMemo(
    () => getArgsStateFromParams(field.args || [], new URLSearchParams(search)),
    [field.args, search],
  )
  useEffect(() => {
    if (field.args.length === 0) {
      execute()
    }
  }, [execute, field.args.length])
  const stateLoader = (
    <>
      {!called ? <Alert message="Not Executed Yet!" type="warning" /> : null}
      {loading ? (
        <div className="text-center">
          <Spin size="large" />
        </div>
      ) : null}
      {error ? <Alert message={error.message} type="error" /> : null}
    </>
  )
  const result = (
    <>
      {field.args.length > 0 ? (
        <ArgsCollector
          field={field}
          value={argsParams}
          onSubmit={onArgsSubmit}
          geekMode={geekMode}
        />
      ) : null}
      <h3 className="margin-vertical">Execution result</h3>
      {stateLoader}
      {data && data[field.name] ? (
        <PrimitiveRead
          type={field.type}
          value={data[field.name]}
          label={field.name}
        ></PrimitiveRead>
      ) : null}
    </>
  )
  if (!geekMode) return result
  return (
    <section>
      <Tabs defaultActiveKey={'QueryBody'} activeKey={tab} onChange={updateTab}>
        <TabPane tab="Query Body" key="QueryBody">
          <GraphqlCodeBlock
            className="GraphqlCodeBlock"
            queryBody={queryBody}
          />
        </TabPane>
        <TabPane tab="Response Body" key="ResponseBody">
          {stateLoader}
          {data ? <ReactJson src={data} /> : null}
          {error ? <ReactJson src={error} /> : null}
        </TabPane>
        <TabPane tab="Renderer" key="Renderer">
          {result}
        </TabPane>
      </Tabs>
    </section>
  )
}

export default ExecutionRenderer
