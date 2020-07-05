import { useCallback, useMemo } from 'react'
import { useHistory, useLocation } from 'react-router-dom'

const getCurrentTab = (
  routeTab: string | undefined | null,
  defaultTab: string,
  validTabs?: string[] | null,
  ignoreCaseToMatch?: boolean,
) => {
  if (!routeTab) return defaultTab
  if (!validTabs) return routeTab
  const toMatch = ignoreCaseToMatch ? routeTab.toUpperCase() : routeTab
  const tab = validTabs.find((u) => {
    return (ignoreCaseToMatch ? u.toUpperCase() : u) === toMatch
  })
  return tab || defaultTab
}

export function useTabSync(
  defaultTab: string,
  ignoreCaseToMatch?: boolean,
  validTabs?: string[],
): [string, (tab: string) => void] {
  const location = useLocation()
  const history = useHistory()
  const queryParams = useMemo(() => new URLSearchParams(location.search), [
    location.search,
  ])
  const updateTab = useCallback(
    (key: string) => {
      const urlParams = new URLSearchParams(location.search)
      urlParams.set('tab', key)

      history.push({
        pathname: location.pathname,
        search: urlParams.toString(),
      })
    },
    [history, location.search, location.pathname],
  )
  return [
    getCurrentTab(
      queryParams.get('tab'),
      defaultTab,
      validTabs,
      ignoreCaseToMatch,
    ),
    updateTab,
  ]
}
