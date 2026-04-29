import { nprogress } from '@mantine/nprogress'
import { useIsFetching } from '@tanstack/react-query'
import { useEffect } from 'react'

export const QueryNavigationLoader = () => {
  const isFetching = useIsFetching()

  useEffect(() => {
    if (isFetching > 0) {
      nprogress.start()
    } else {
      nprogress.complete()
    }
  }, [isFetching])

  return null
}
