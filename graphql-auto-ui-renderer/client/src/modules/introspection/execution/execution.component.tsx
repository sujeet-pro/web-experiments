import { Alert, InputNumber, Space, Switch } from 'antd'
import React, { FC, useCallback, useContext, useState } from 'react'
import ErrorBoundary from '../../../components/error-boundary/error-boundary.component'
import IntrospectionContext from '../introspection.context'
import ExecuteMutation from './components/execute-mutation.component'
import ExecuteQuery from './components/execute-query.component'

export type ExecutionProps = {
  name: string
  renderTabs?: boolean
}

const Execution: FC<ExecutionProps> = ({ name, renderTabs }) => {
  const { schema } = useContext(IntrospectionContext)
  const [showTabs, setShowTabs] = useState(renderTabs || false)
  const [depth, setDepth] = useState<number>(2)
  const onDepthChange = useCallback((value: string | number | undefined) => {
    value =
      value === undefined
        ? 2
        : typeof value === 'string'
        ? parseInt(value, 10)
        : value
    if (value > 0) {
      setDepth(value)
    }
  }, [])
  const queryType = schema.getQueryType()?.getFields()[name]
  const mutationType = schema.getMutationType()?.getFields()[name]

  const header = (
    <div className="display-flex">
      <span className="spacer" />
      <Space align="center">
        <span>Geek Mode</span>
        <Switch checked={showTabs} onClick={setShowTabs} title="Geek Mode" />
        <span>Output Response Depth</span>
        <InputNumber value={depth} onChange={onDepthChange} min={1} max={4} />
      </Space>
    </div>
  )
  if (queryType) {
    return (
      <div>
        {header}
        <ErrorBoundary>
          <ExecuteQuery field={queryType} renderTabs={showTabs} depth={depth} />
        </ErrorBoundary>
      </div>
    )
  } else if (mutationType) {
    return (
      <div>
        {header}
        <ErrorBoundary>
          <ExecuteMutation
            field={mutationType}
            renderTabs={showTabs}
            depth={depth}
          />
        </ErrorBoundary>
      </div>
    )
  }
  return <Alert message={`${name} is not executable`} type="error" />
}

export default Execution
