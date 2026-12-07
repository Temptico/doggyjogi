// One client entry for the pages that hydrate (INTERACTIVE in routes.ts). The HTML says which route it is
// (data-* attributes set by vite.config.ts), so this file does not bundle the route list.
import { mount } from './mount'
import { pageLoaders } from './pageLoaders'
import type { Route, RouteKind } from './routes'

const { route: path = '/', kind = 'notFound' } = document.documentElement.dataset
const route: Route = {
  path,
  file: '',
  kind: kind as RouteKind,
  lang: document.documentElement.lang as Route['lang'],
  hydrate: true,
}

pageLoaders[route.kind]().then(({ default: Page }) => mount(<Page route={route} />))
