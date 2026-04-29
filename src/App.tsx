import { QueryClientProvider } from '@tanstack/react-query'
import './App.css'
import { MantineProvider } from '@mantine/core'
import { DatesProvider } from '@mantine/dates'
import { ModalsProvider } from '@mantine/modals'
import { Notifications } from '@mantine/notifications'
import { NavigationProgress } from '@mantine/nprogress'
import { RouterProvider } from 'react-router'
import { queryClient } from '@/config/queryClient'
import { theme } from '@/config/theme'
import { router } from '@/routes/Navigation'
import { QueryNavigationLoader } from '@/shared/components/QueryNavigationLoader'

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <MantineProvider theme={theme}>
        <ModalsProvider>
          <NavigationProgress />
          <QueryNavigationLoader />
          <DatesProvider settings={{ locale: 'es' }}>
            <Notifications />
            <RouterProvider router={router} />
          </DatesProvider>
        </ModalsProvider>
      </MantineProvider>
    </QueryClientProvider>
  )
}

export default App
