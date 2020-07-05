import { DeleteOutlined, PlusOutlined } from '@ant-design/icons/lib'
import { Alert, Button, Card, Collapse, Tag } from 'antd'
import { getNamedType, getNullableType, isListType } from 'graphql'
import React, { FC, useCallback } from 'react'
import { v4 } from 'uuid'
import { parseLabelString } from '../../common/label/label.component'
import styles from '../primitive-common.module.scss'
import PrimitiveWrite from '../primitive-write.component'
import { PrimitiveWriteProps } from '../primitive.modal'

type ValueMap = { [id: string]: { value: any; isValid: boolean; id: string } }

const getValueMap = (arr: any[] = []) => {
  const map: ValueMap = {}
  for (let unit of arr) {
    const id = v4()
    map[id] = { value: unit, isValid: true, id }
  }
  return map
}

const { Panel } = Collapse
const ListWrite: FC<PrimitiveWriteProps> = ({
  label,
  type,
  value,
  onChange,
  changeKey,
}) => {
  const receivedValue: ValueMap = getValueMap(value)
  const nullable = getNullableType(type)
  const title = `${
    label ? parseLabelString(label) : ''
  } (type: ${type.toString()})`
  const addNext = useCallback(() => {
    onChange(changeKey, [...(value || []), null], true)
  }, [changeKey, onChange, value])
  const onChangeHandler = useCallback(
    (keyId, keyIdValue, keyIdIsValid) => {
      if (receivedValue[keyId].value === keyIdValue) return
      receivedValue[keyId].value = keyIdValue
      receivedValue[keyId].isValid = keyIdIsValid
      const values = Object.values(receivedValue)
      const nextValue = values.map((u) => u.value)
      const nextValid = values.every((u) => u.isValid)
      onChange(changeKey, nextValue, nextValid)
    },
    [changeKey, onChange, receivedValue],
  )
  const removeItem = useCallback(
    (keyId) => {
      if (!receivedValue[keyId]) return
      delete receivedValue[keyId]
      const values = Object.values(receivedValue)
      const nextValue = values.map((u) => u.value)
      const nextValid = values.every((u) => u.isValid)
      onChange(changeKey, nextValue, nextValid)
    },
    [changeKey, onChange, receivedValue],
  )
  if (!isListType(nullable)) {
    return (
      <Alert message={`${type.toString()} is not of List type`} type="error" />
    )
  }
  const namedType = getNamedType(type)
  const renderValues = Object.values(receivedValue)
  const activeKeys = Object.keys(renderValues)
  return (
    <Card
      size="small"
      title={title}
      extra={value?.length ? <Tag>{value.length} Items</Tag> : null}
      className={styles.marginBottom}
      actions={[
        <span onClick={addNext}>
          <PlusOutlined /> Add New Row
        </span>,
      ]}
    >
      {renderValues.length === 0 ? (
        <div>No Items In List</div>
      ) : !Array.isArray(value) ? (
        <Alert message="Value is not list" type="error" />
      ) : (
        <Collapse activeKey={activeKeys}>
          {renderValues.map(({ id, value: unitValue }, idx) => (
            <Panel
              key={idx}
              showArrow={false}
              header={`${idx + 1}: ${label} - ${id}`}
              extra={
                <Button
                  type="primary"
                  danger
                  ghost
                  size="small"
                  icon={<DeleteOutlined />}
                  onClick={(e) => {
                    removeItem(id)
                    e.stopPropagation()
                  }}
                />
              }
            >
              <PrimitiveWrite
                changeKey={id}
                onChange={onChangeHandler}
                type={namedType}
                value={unitValue}
              />
            </Panel>
          ))}
        </Collapse>
      )}
    </Card>
  )
}

export default ListWrite
