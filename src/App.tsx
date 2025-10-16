import { RouterProvider } from 'react-router-dom'
import { router } from './routes/router'
import { ThemeProvider } from './components/ThemeProvider'
import { Provider } from 'react-redux'
import reduxStore from './store/redux.store'
import { Toaster } from './components/ui/sonner'

function App() {

  return (
    <Provider store={reduxStore}>
      <ThemeProvider defaultTheme='dark' storageKey='vite-ui-theme'>
        <RouterProvider router={router} />
        <Toaster />
      </ThemeProvider>
    </Provider>
  )
}

export default App
