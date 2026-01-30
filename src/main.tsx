import {StrictMode} from 'react'
import {createRoot} from 'react-dom/client'
import App from './App.tsx'
import {QueryClient, QueryClientProvider} from '@tanstack/react-query'
import {FavoritesProvider} from './context/FavoritesContext.tsx'
import {BrowserRouter} from 'react-router-dom'
import {Provider} from './components/ui/provider.tsx'

const queryClient = new QueryClient()

const root = createRoot(document.getElementById('root') as HTMLElement)
root.render(
  <StrictMode>
    <Provider>
      <QueryClientProvider client={queryClient}>
        <FavoritesProvider>
          <BrowserRouter>
            <App />
          </BrowserRouter>
        </FavoritesProvider>
      </QueryClientProvider>
    </Provider>
  </StrictMode>
)
