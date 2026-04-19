import { Alert, Button, Col, Collapse, Dropdown, Row } from 'antd'
import { getNullableType, isObjectType } from 'graphql'
import React, { FC, useContext } from 'react'
import { MenuOutlined } from '@ant-design/icons'
import { gutter } from '../../../../constants/antd-defaults.constants'
import ExecutorLink from '../../common/executor-link/executor-link.component'
import IntrospectionContext from '../../introspection.context'
import PrimitiveRead from '../primitive-read.component'
import { PrimitiveReadProps } from '../primitive.modal'
import { parseLabelString } from '../../common/label/label.component'
import { segregateObjectFields } from './object.utility'

const { Panel } = Collapse
const ObjectRead: FC<PrimitiveReadProps> = ({ type, value, label }) => {
  const { methodMapper } = useContext(IntrospectionContext)
  if (value === null || value === undefined) return null
  const title = `${
    label ? parseLabelString(label) : ''
  } (type: ${type.toString()})`
  const nullable = getNullableType(type)
  if (!isObjectType(nullable)) {
    return <Alert message={`${type.toString()} is not of Object type`} />
  }
  const { columnRenders, rowRenders } = segregateObjectFields(nullable)
  return (
    <Collapse expandIconPosition="right" defaultActiveKey={nullable.name}>
      <Panel
        key={nullable.name}
        header={title}
        extra={
          methodMapper[nullable.name] ? (
            <Dropdown
              trigger={['click']}
              overlay={
                <ExecutorLink
                  type={nullable.name}
                  linkType="all"
                  renderMode="menu"
                  entityId={value?.id}
                />
              }
            >
              <Button
                type="primary"
                ghost
                icon={<MenuOutlined />}
                size="small"
                onClick={(e) => e.stopPropagation()}
              >
                Methods
              </Button>
            </Dropdown>
          ) : null
        }
      >
        <Row gutter={gutter}>
          {columnRenders.map((field) => (
            <Col key={field.name} xs={24} sm={12} md={8} lg={6}>
              <PrimitiveRead
                type={field.type}
                value={value[field.name]}
                label={field.name}
              />
            </Col>
          ))}
        </Row>

        {rowRenders.map((field) => (
          <PrimitiveRead
            key={field.name}
            type={field.type}
            label={field.name}
            value={value[field.name]}
          />
        ))}
      </Panel>
    </Collapse>
  )
}

export default ObjectRead
