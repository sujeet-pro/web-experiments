import { Alert, Button, Card, Col, Row, Space, Switch } from 'antd'
import { GraphQLDirective, GraphQLField, GraphQLNamedType } from 'graphql'
import React, { FC, useContext, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { gutter } from '../../../constants/antd-defaults.constants'
import IntrospectionContext from '../introspection.context'
import DocsGraphQlNamedTypes from './docs-graphql-name-types.component'
import DocsMethod from './docs-method.component'
import { DocsTabEnum } from './docs.constants'
import styles from './docs.module.scss'
import { getFilteredFields, getTypes } from './docs.utility'

const DocsTab: FC<{ tab: DocsTabEnum }> = ({ tab }) => {
  const [showSystemTypes, setShowSystemTypes] = useState(
    tab === DocsTabEnum.SCALER,
  )
  const { schema } = useContext(IntrospectionContext)
  const [items, docType] = useMemo((): [
    (GraphQLField<any, any> | GraphQLDirective | GraphQLNamedType)[],
    'method' | 'directive' | 'type',
  ] => {
    switch (tab) {
      case DocsTabEnum.QUERY:
        return [getFilteredFields(schema.getQueryType()), 'method']
      case DocsTabEnum.MUTATION:
        return [getFilteredFields(schema.getMutationType()), 'method']
      case DocsTabEnum.DIRECTIVE:
        return [schema.getDirectives() as GraphQLDirective[], 'directive']
      default:
        return [
          getTypes(schema.getTypeMap(), tab, showSystemTypes, [
            schema.getQueryType()?.name,
            schema.getMutationType()?.name,
          ]),
          'type',
        ]
    }
  }, [tab, showSystemTypes, schema])

  return (
    <section className={styles.padding}>
      <Row gutter={gutter}>
        <Col flex="auto" />
        <Col>
          <Space>
            <span>Show System Values</span>
            <Switch
              checked={showSystemTypes}
              onChange={setShowSystemTypes}
              title="Show System Enum"
            />
          </Space>
        </Col>
      </Row>
      {items.map((item) => (
        <Row gutter={gutter} key={item.name}>
          <Col xs={24}>
            <Card
              size="small"
              className={styles.card}
              title={item.name}
              extra={
                docType === 'method' ? (
                  <Link to={`/query/${item.name}`}>
                    <Button type="primary" size="small">
                      Execute
                    </Button>
                  </Link>
                ) : null
              }
            >
              <p>{item.description || 'No Description'}</p>
              {docType === 'method' ? (
                <DocsMethod field={item as GraphQLField<any, any>} tab={tab} />
              ) : null}
              {docType === 'type' ? (
                <DocsGraphQlNamedTypes
                  type={item as GraphQLNamedType}
                  tab={tab}
                />
              ) : null}
            </Card>
          </Col>
        </Row>
      ))}
      {items.length === 0 ? (
        <Alert message={`No items found for type: ${tab}`} type="info" />
      ) : null}
    </section>
  )
}

export default DocsTab
