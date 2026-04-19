import { Alert, Card, Collapse, Tag } from 'antd'
import { getNamedType, getNullableType, isListType } from 'graphql'
import React, { FC } from 'react'
import PrimitiveRead from '../primitive-read.component'
import { PrimitiveReadProps } from '../primitive.modal'
import { parseLabelString } from '../../common/label/label.component'
import styles from '../primitive-common.module.scss'

const { Panel } = Collapse
const ListRead: FC<PrimitiveReadProps> = ({ type, value, label }) => {
  const nullable = getNullableType(type)
  const title = `${
    label ? parseLabelString(label) : ''
  } (type: ${type.toString()})`
  if (!isListType(nullable)) {
    return (
      <Alert message={`${type.toString()} is not of List type`} type="error" />
    )
  }
  if (value === null || value === undefined) return null
  const namedType = getNamedType(type)
  return (
    <Card
      size="small"
      title={title}
      extra={value?.length ? <Tag>{value.length} Items</Tag> : null}
      className={styles.marginBottom}
    >
      {value?.length === 0 ? (
        <div>No Items In List</div>
      ) : !Array.isArray(value) ? (
        <Alert message="Value is not list" type="error" />
      ) : (
        <Collapse expandIconPosition="right" defaultActiveKey="0">
          {value?.map((value, idx) => (
            <Panel key={idx} header={`${label || 'Entry'} - ${idx + 1}`}>
              <PrimitiveRead type={namedType} value={value} />
            </Panel>
          ))}
        </Collapse>
      )}
    </Card>
  )
}

export default ListRead
