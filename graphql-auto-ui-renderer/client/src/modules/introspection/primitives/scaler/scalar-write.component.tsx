import { Alert, DatePicker, Input, InputNumber, Switch } from 'antd'
import { getNullableType, isNullableType, isScalarType } from 'graphql'
import moment from 'moment'
import React, { ChangeEvent, FC, useCallback, useEffect, useState } from 'react'
import { PrimitiveWriteProps } from '../primitive.modal'
import Label from '../../common/label/label.component'
import { isValidEmail, ScalarType, validURL } from './scalar.constants'

const { TextArea } = Input
const IntParser = (value?: string) => (value ? Number.parseInt(value, 10) : 0)
const FloatParser = (value?: string) => (value ? Number.parseFloat(value) : 0)

const ScalarInput: FC<PrimitiveWriteProps> = ({
  type,
  label,
  value,
  changeKey,
  onChange,
}) => {
  const receivedValue = value as string | number | boolean | null | undefined
  const [scalarValue, setScalarValue] = useState(receivedValue)
  const isNullable = isNullableType(type)
  const nullableType = getNullableType(type)

  const onDateChange = useCallback((dateValue: moment.Moment | null) => {
    setScalarValue(dateValue ? dateValue.toISOString() : null)
  }, [])

  const onInputChange = useCallback(
    (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setScalarValue(e.target.value)
    },
    [],
  )

  useEffect(() => {
    if (receivedValue === scalarValue) return
    let isValid = isNullable
      ? true
      : scalarValue !== undefined && scalarValue !== null
    if (isScalarType(nullableType)) {
      if (nullableType.name === 'Email' && scalarValue) {
        isValid = isValidEmail(scalarValue as string)
      } else if (nullableType.name === 'URL' && scalarValue) {
        isValid = validURL(scalarValue as string)
      }
      onChange(changeKey, scalarValue, isValid)
    }
  }, [
    changeKey,
    onChange,
    scalarValue,
    isNullable,
    nullableType,
    receivedValue,
  ])

  if (!isScalarType(nullableType)) {
    return (
      <Alert
        message={`${type.toString()} is not of Scalar Type`}
        type="warning"
      />
    )
  }
  switch (nullableType.name) {
    case ScalarType.Boolean:
      return (
        <Switch
          defaultChecked={false}
          checked={Boolean(value)}
          onChange={setScalarValue}
        />
      )
    case ScalarType.DateTime:
      return (
        <DatePicker
          showTime
          value={moment(scalarValue as string)}
          onChange={onDateChange}
        />
      )
    case ScalarType.Email:
      return (
        <Input
          placeholder="Enter Email Id here"
          value={scalarValue as string}
          inputMode="email"
          onChange={onInputChange}
        />
      )
    case ScalarType.Float:
      return (
        <InputNumber
          value={value as number}
          parser={FloatParser}
          onChange={setScalarValue}
        />
      )
    case ScalarType.Int:
      return (
        <InputNumber
          value={scalarValue as number}
          parser={IntParser}
          step={1}
          onChange={setScalarValue}
        />
      )
    case ScalarType.ID:
    case ScalarType.String:
      return (
        <Input
          placeholder="enter value here"
          value={scalarValue as string}
          onChange={onInputChange}
        />
      )
    case ScalarType.Text:
      return (
        <TextArea
          rows={4}
          value={(scalarValue || '') as string}
          onChange={onInputChange}
          placeholder="Enter multi-line Text here"
        />
      )
    case ScalarType.URL:
      return (
        <Input
          placeholder="Enter fully qualified URL"
          value={scalarValue as string}
          inputMode="url"
          onChange={onInputChange}
        />
      )
    case ScalarType.Password:
      return (
        <Input.Password
          value={value}
          onChange={onInputChange}
          placeholder="Enter Secret Value"
        />
      )
    default:
      return (
        <Alert
          message={`Invalid scalar Type Provided: ${nullableType.name}`}
          type="error"
        />
      )
  }
}

const ScalarWrite: FC<PrimitiveWriteProps> = ({
  type,
  label,
  value,
  changeKey,
  onChange,
}) => {
  return (
    <div>
      {label ? <Label label={label} type={type} /> : null}
      <ScalarInput
        type={type}
        changeKey={changeKey}
        onChange={onChange}
        value={value}
      />
    </div>
  )
}

export default ScalarWrite
