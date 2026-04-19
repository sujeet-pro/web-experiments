import { ExoticComponent, LazyExoticComponent } from 'react'
import { RouteProps } from 'react-router-dom'
import { AccessCheckProps } from '../modules/auth/access-check/access-check.component'
import ConfirmUser from './confirm-user/confirm-user.index'
import Home from './home/home.index'
import Login from './login/login.index'
import Query from './query/query.index'
import Visualizer from './docs/docs.index'
import SignUp from './sign-up/sign-up.index'

type RouteConfigType = {
  routeProps: RouteProps
  component: ExoticComponent<any> | LazyExoticComponent<any>
  componentProps?: any
  accessCheckProps?: AccessCheckProps
}

export const routeConfig: RouteConfigType[] = [
  {
    routeProps: { path: '/login', exact: true },
    component: Login,
    accessCheckProps: { isPublic: true },
  },
  {
    routeProps: { path: '/sign-up', exact: true },
    component: SignUp,
    accessCheckProps: { isPublic: true },
  },
  {
    routeProps: { path: '/confirm/:id', exact: true },
    component: ConfirmUser,
    accessCheckProps: { isPublic: true },
  },
  {
    routeProps: { path: '/home', exact: true },
    component: Home,
  },
  {
    routeProps: { path: '/docs', exact: true },
    component: Visualizer,
  },
  {
    routeProps: { path: '/query/:query', exact: true },
    component: Query,
  },
]
