import React from 'react'
import ReactDOM from 'react-dom'
import { ApolloProvider } from '@apollo/client'
import 'antd/dist/antd.css'
import './index.scss'
import App from './App'
import ErrorBoundary from './components/error-boundary/error-boundary.component'
import { AuthContextProvider } from './modules/auth/auth.context'
import { IntrospectionContextProvider } from './modules/introspection/introspection.context'
import { client } from './graphql/client.graphql'
import * as serviceWorker from './serviceWorker'

ReactDOM.render(
  <React.StrictMode>
    <ErrorBoundary>
      <ApolloProvider client={client}>
        <IntrospectionContextProvider>
          <AuthContextProvider>
            <App />
          </AuthContextProvider>
        </IntrospectionContextProvider>
      </ApolloProvider>
    </ErrorBoundary>
  </React.StrictMode>,
  document.getElementById('root'),
)

// If you want your app to work offline and load faster, you can change
// unregister() to register() below. Note this comes with some pitfalls.
// Learn more about service workers: https://bit.ly/CRA-PWA
serviceWorker.unregister()
