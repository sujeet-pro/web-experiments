import { MutationOptions, QueryLazyOptions } from '@apollo/client'
import { Alert, Spin, Tabs } from 'antd'
import { GraphQLField } from 'graphql'
import { GraphqlCodeBlock } from 'graphql-syntax-highlighter-react'
import React, { FC, useCallback, useEffect } from 'react'
import ReactJson from 'react-json-view'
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
  const onArgsSubmit = useCallback(
    (args) => {
      execute({
        variables: args,
      })
    },
    [execute],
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
          args={field.args}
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
