import { Alert, Button, Col, Row, Typography } from 'antd'
import {
  GraphQLNamedType,
  isEnumType,
  isInputObjectType,
  isObjectType,
} from 'graphql'
import React, { FC, useContext } from 'react'
import { Link } from 'react-router-dom'
import { gutter } from '../../../constants/antd-defaults.constants'
import ExecutorLink from '../common/executor-link/executor-link.component'
import IntrospectionContext from '../introspection.context'
import { getRelatedMethodsForType } from '../introspection.utility'
import PrimitiveRead from '../primitives/primitive-read.component'
import PrimitiveWrite from '../primitives/primitive-write.component'
import Label, { parseLabelString } from '../common/label/label.component'
import { scalarDefaultValueForSchema } from '../primitives/scaler/scalar.constants'
import { DocsTabEnum } from './docs.constants'

import styles from './docs.module.scss'

export type DocsGraphQlNamedTypesProps = {
  type: GraphQLNamedType
  tab: DocsTabEnum
}

const { Text } = Typography
const RelatedMethods: FC<{ title: string; methods: string[] }> = ({
  title,
  methods,
}) => {
  if (methods.length <= 0) return null
  return (
    <div>
      <h4>{title}</h4>
      <div>
        {methods.map((method) => (
          <Link
            key={method}
            to={`/query/${method}`}
            className={styles.linkButtons}
          >
            <Button type="primary" ghost>
              {parseLabelString(method)}
            </Button>
          </Link>
        ))}
      </div>
    </div>
  )
}

const RelatedMethodGroup: FC<{ type: GraphQLNamedType }> = ({ type }) => {
  const { schema } = useContext(IntrospectionContext)
  const {
    inMutationArgs,
    inMutationOutput,
    inQueryArgs,
    inQueryOutput,
  } = getRelatedMethodsForType(schema, type)
  return (
    <>
      <RelatedMethods title="Usage in Query Arguments" methods={inQueryArgs} />
      <RelatedMethods title="Usage in Query Output" methods={inQueryOutput} />
      <RelatedMethods
        title="Usage in Mutation Arguments"
        methods={inMutationArgs}
      />
      <RelatedMethods
        title="Usage in Mutation Output"
        methods={inMutationOutput}
      />
    </>
  )
}

const DocsGraphQlNamedTypes: FC<DocsGraphQlNamedTypesProps> = ({
  type,
  tab,
}) => {
  const dummyChange = () => {}
  if (tab === DocsTabEnum.SCALER || tab === DocsTabEnum.ENUM) {
    const value = isEnumType(type)
      ? type.getValues()[0].value
      : scalarDefaultValueForSchema[type.name]
    return (
      <>
        <RelatedMethodGroup type={type} />
        <Row gutter={gutter}>
          <Col xs={24} sm={12}>
            <Label label="Read" />
            <PrimitiveRead type={type} value={value} />
          </Col>
          <Col xs={24} sm={12}>
            <Label label="Write" />
            <PrimitiveWrite
              type={type}
              changeKey="changeKey"
              value={value}
              onChange={dummyChange}
            />
          </Col>
        </Row>
      </>
    )
  }
  if (isInputObjectType(type) || isObjectType(type)) {
    const fields = Object.values(type.getFields())
    return (
      <>
        {isObjectType(type) ? (
          <ExecutorLink
            linkType="all"
            type={type.name}
            className={styles.marginBottom}
            heading={
              <h4>
                Method Mapping does based on the naming convention (Auto -
                generated)
              </h4>
            }
          />
        ) : null}
        <RelatedMethodGroup type={type} />
        <h4 className={styles.marginTop}>Fields</h4>
        <Row gutter={gutter}>
          {fields.map((field) => (
            <Col xs={24} sm={12} md={8} lg={6} key={field.name}>
              <Text strong>
                {field.name}: {field.type.toString()}
              </Text>
              <p>{field.description || 'No Field Description'}</p>
              {field.isDeprecated ? (
                <Alert
                  message="Deprecated"
                  description={field.deprecationReason}
                  type="warning"
                />
              ) : null}
            </Col>
          ))}
        </Row>
      </>
    )
  }
  return null
}

export default DocsGraphQlNamedTypes
