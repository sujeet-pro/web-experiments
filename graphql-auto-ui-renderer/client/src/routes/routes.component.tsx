import React, { FC, Suspense, useContext } from 'react'
import { Switch, Route, Redirect } from 'react-router-dom'
import AccessCheck from '../modules/auth/access-check/access-check.component'
import ErrorBoundary from '../components/error-boundary/error-boundary.component'
import FullScreenLoader from '../components/full-screen-loader/full-screen-loader.component'
import Error404 from './error-404/error-404.component'
import AuthContext from '../modules/auth/auth.context'
import { routeConfig } from './routes.config'

const Routes: FC<{}> = () => {
  const { isAuthenticated } = useContext(AuthContext)
  return (
    <Switch>
      <Route path="/" exact>
        <Redirect to={isAuthenticated ? '/docs' : '/login'} />
      </Route>
      {routeConfig.map((config) => (
        <Route {...config.routeProps} key={config.routeProps.path + '_key'}>
          <ErrorBoundary>
            <Suspense fallback={<FullScreenLoader />}>
              <AccessCheck {...(config.accessCheckProps || {})}>
                <config.component />
              </AccessCheck>
            </Suspense>
          </ErrorBoundary>
        </Route>
      ))}
      <Route>
        <Error404 />
      </Route>
    </Switch>
  )
}

export default Routes
