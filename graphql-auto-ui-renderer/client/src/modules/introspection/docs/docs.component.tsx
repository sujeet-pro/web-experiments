import { Tabs } from 'antd'
import React, { FC, useContext } from 'react'
import { GraphqlCodeBlock } from 'graphql-syntax-highlighter-react'
import { useTabSync } from '../common/tab-sync.hook'
import IntrospectionContext from '../introspection.context'
import DocsTab from './docs-tab.component'
import { DocsTabEnum } from './docs.constants'
import styles from './docs.module.scss'

const tabs = [
  DocsTabEnum.QUERY,
  DocsTabEnum.MUTATION,
  DocsTabEnum.OBJECT,
  DocsTabEnum.INPUT_OBJECT,
  DocsTabEnum.ENUM,
  DocsTabEnum.SCALER,
  DocsTabEnum.DIRECTIVE,
  DocsTabEnum.INTERFACE,
  DocsTabEnum.UNION,
]

const { TabPane } = Tabs
const DocsRenderer: FC<{}> = () => {
  const { printableSchema } = useContext(IntrospectionContext)
  const [tab, updateTab] = useTabSync('Schema', true, tabs)

  return (
    <div className={styles.container}>
      <Tabs
        defaultActiveKey="Schema"
        activeKey={tab}
        centered
        onChange={updateTab}
      >
        <TabPane tab="Schema" key="Schema">
          <div className={styles.padding}>
            <GraphqlCodeBlock
              className="GraphqlCodeBlock"
              queryBody={printableSchema}
            />
          </div>
        </TabPane>
        {tabs.map((tab) => (
          <TabPane tab={tab} key={tab}>
            <DocsTab tab={tab} />
          </TabPane>
        ))}
      </Tabs>
    </div>
  )
}

export default DocsRenderer
