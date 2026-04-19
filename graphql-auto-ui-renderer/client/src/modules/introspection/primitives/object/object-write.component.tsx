import { Alert, Card, Col, Row } from 'antd'
import {
  getNullableType,
  GraphQLInputObjectType,
  GraphQLObjectType,
  isInputObjectType,
  isObjectType,
} from 'graphql'
import React, { FC, useCallback, useMemo } from 'react'
import { gutter } from '../../../../constants/antd-defaults.constants'
import { parseLabelString } from '../../common/label/label.component'
import styles from '../primitive-common.module.scss'
import PrimitiveWrite from '../primitive-write.component'
import { PrimitiveWriteProps } from '../primitive.modal'
import { segregateObjectFields } from './object.utility'

type TypeObject = { [id: string]: any }
type ValueMap = {
  key: string
  value: any
  isValid: boolean
}
const getValueMap = (
  value: TypeObject,
  type: GraphQLObjectType<any, any> | GraphQLInputObjectType,
): Record<string, ValueMap> => {
  const map: TypeObject = {}
  // for (let field of Object.values(type.getFields())) {
  //   map[field.name] = {
  //     key: field.name,
  //     value: value[field.name],
  //     isValid: true,
  //   }
  // }
  for (let [key, unit] of Object.entries(value)) {
    map[key] = {
      key,
      value: unit,
      isValid: true,
    }
  }
  return map
}

const ObjectWrite: FC<PrimitiveWriteProps> = ({
  label,
  type,
  value,
  onChange,
  changeKey,
}) => {
  const nullable = getNullableType(type)
  const title = `${
    label ? parseLabelString(label) : ''
  } (type: ${type.toString()})`
  const { columnRenders, rowRenders, receivedValue } = useMemo(() => {
    if (isObjectType(nullable) || isInputObjectType(nullable)) {
      return {
        ...segregateObjectFields(nullable),
        receivedValue: getValueMap(value || {}, nullable),
      }
    }
    return { columnRenders: [], rowRenders: [], receivedValue: {} }
  }, [nullable, value])
  const onChangeHandler = useCallback(
    (changeKeyField, valueField, isFieldValid) => {
      if (receivedValue[changeKeyField]?.value === valueField) return
      if (!receivedValue[changeKeyField]) {
        receivedValue[changeKeyField] = {
          key: changeKeyField,
          value: valueField,
          isValid: isFieldValid,
        }
      }
      receivedValue[changeKeyField].value = valueField
      receivedValue[changeKeyField].isValid = isFieldValid
      const nextValue: Record<string, any> = {}
      const values = Object.values(receivedValue)
      for (let u of values) {
        nextValue[u.key] = u.value
      }
      const nextIsValid = values.every((u) => u.isValid)
      onChange(changeKey, nextValue, nextIsValid)
    },
    [changeKey, onChange, receivedValue],
  )

  if (!isObjectType(nullable) && !isInputObjectType(nullable)) {
    return (
      <Alert
        message={`${type.toString()} is not of Object/Input Object type`}
      />
    )
  }

  return (
    <Card size="small" title={title} className={styles.marginBottom}>
      <Row gutter={gutter}>
        {columnRenders.map((field) => (
          <Col key={field.name} xs={24} sm={12} md={8} lg={6}>
            <PrimitiveWrite
              type={field.type}
              value={receivedValue[field.name]?.value}
              label={field.name}
              changeKey={field.name}
              onChange={onChangeHandler}
            />
          </Col>
        ))}
      </Row>

      {rowRenders.map((field) => (
        <PrimitiveWrite
          key={field.name}
          type={field.type}
          label={field.name}
          value={receivedValue[field.name]?.value}
          changeKey={field.name}
          onChange={onChangeHandler}
        />
      ))}
    </Card>
  )
}

export default ObjectWrite
