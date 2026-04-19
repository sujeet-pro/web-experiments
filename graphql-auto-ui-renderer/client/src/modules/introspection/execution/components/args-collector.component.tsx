import { Button, Card } from 'antd'
import {
  getNullableType,
  GraphQLArgument,
  GraphQLField,
  isScalarType,
} from 'graphql'
import React, {
  Dispatch,
  FC,
  SetStateAction,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from 'react'
import ReactJson from 'react-json-view'
import { useLocation } from 'react-router-dom'
import PrimitiveWrite from '../../primitives/primitive-write.component'

export type ArgsCollectorProps = {
  field: GraphQLField<any, any>
  onSubmit: (variables: any) => void
  geekMode: boolean
  value: Record<string, any>
}

type TObject = { [idx: string]: any }

const ArgsCollector: FC<ArgsCollectorProps> = ({
  field,
  geekMode,
  onSubmit,
  value,
}) => {
  const args = field.args
  const [state, setState] = useState(value)
  const onChangeHandler = useCallback(
    (argKey, argValue, isArgValid) => {
      setState((preState) => {
        if (preState[argKey] === argValue) return preState
        return { ...preState, [argKey]: argValue }
      })
    },
    [setState],
  )
  const onInit = useCallback(() => {
    onSubmit(state)
  }, [onSubmit, state])
  useEffect(() => {
    setState(value)
  }, [value])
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
        <Card
          title="Argument Variables"
          size="small"
          className="margin-vertical"
        >
          <ReactJson src={state} />
        </Card>
      ) : null}
    </div>
  )
}

export default ArgsCollector
