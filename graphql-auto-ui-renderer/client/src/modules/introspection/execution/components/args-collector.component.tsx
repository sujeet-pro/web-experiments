import { Button, Card } from 'antd'
import { getNullableType, GraphQLArgument, isScalarType } from 'graphql'
import React, { FC, useCallback, useState } from 'react'
import ReactJson from 'react-json-view'
import { useLocation } from 'react-router-dom'
import PrimitiveWrite from '../../primitives/primitive-write.component'

export type ArgsCollectorProps = {
  args: GraphQLArgument[]
  onSubmit: (variables: any) => void
  geekMode: boolean
}

type TObject = { [idx: string]: any }

const ArgsCollector: FC<ArgsCollectorProps> = ({
  args,
  geekMode,
  onSubmit,
}) => {
  const { search } = useLocation<TObject>()
  const defaultState: TObject = {}
  const queryParam = new URLSearchParams(search)
  args.forEach((arg) => {
    if (
      isScalarType(getNullableType(arg.type)) &&
      (queryParam.get(arg.name) || arg.defaultValue)
    ) {
      defaultState[arg.name] = queryParam.get(arg.name) || arg.defaultValue
    }
  })
  const [state, setState] = useState<TObject>(defaultState)
  const onChangeHandler = useCallback((argKey, argValue, isArgValid) => {
    setState((state) => {
      if (state[argKey] === argValue) return state
      return { ...state, [argKey]: argValue }
    })
  }, [])
  const onInit = useCallback(() => {
    onSubmit(state)
  }, [onSubmit, state])

  return (
    <div>
      <div className="display-flex align-items-center justify-content-space-between margin-vertical">
        <h3>Arguments</h3>
        <Button type="primary" onClick={onInit}>
          Execute
        </Button>
      </div>
      {args.map((arg) => (
        <div key={arg.name}>
          <PrimitiveWrite
            type={arg.type}
            changeKey={arg.name}
            onChange={onChangeHandler}
            label={arg.name}
            value={state[arg.name]}
          />
        </div>
      ))}
      {geekMode && state ? (
        <Card title="Argument Variables" size="small">
          <ReactJson src={state} />
        </Card>
      ) : null}
    </div>
  )
}

export default ArgsCollector
