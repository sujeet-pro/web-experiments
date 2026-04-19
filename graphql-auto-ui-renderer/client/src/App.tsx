import { BackTop, Button, Layout, Space } from 'antd'
import React, { useContext } from 'react'
import { BrowserRouter, Link } from 'react-router-dom'
import styles from './App.module.scss'
import AuthContext from './modules/auth/auth.context'
import MethodSelector from './modules/introspection/common/method-selector/method-selector.component'
import Routes from './routes/routes.component'

const { Header, Content, Footer } = Layout

function App() {
  const { logout, isAuthenticated } = useContext(AuthContext)
  return (
    <BrowserRouter>
      <Layout>
        <Header className="display-flex align-items-center">
          {isAuthenticated ? (
            <Space size="large">
              <Link to="/docs">Docs</Link>
              <Button shape="round" type="primary" ghost onClick={logout}>
                Logout
              </Button>
            </Space>
          ) : (
            <Link to="/login">
              <Button shape="round" type="primary">
                Login
              </Button>
            </Link>
          )}
          <span className="spacer" />
          <MethodSelector />
        </Header>
        <Content className={styles.content}>
          <Routes />
          <BackTop />
        </Content>
        <Footer style={{ textAlign: 'center' }}>
          Sujeet Jaiswal ©2020 Created by Sujeet Kumar Jaiswal
        </Footer>
      </Layout>
    </BrowserRouter>
  )
}

export default App
