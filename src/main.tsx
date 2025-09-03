import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { MantineProvider } from '@mantine/core'
import { Notifications } from '@mantine/notifications'
import App from './App'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <MantineProvider defaultColorScheme="dark" theme={{
fontFamily: 'Inter, system-ui, Avenir, Helvetica, Arial, sans-serif',
primaryColor: 'violet',
defaultRadius: 'md',
}}>
<Notifications position="top-right" />
<App />
</MantineProvider>
  </StrictMode>,
)
