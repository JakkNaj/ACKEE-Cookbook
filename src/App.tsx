import { RouterProvider, createBrowserRouter } from 'react-router-dom'
import { HomePage } from './pages/homePage/HomePage'
import { RecipeDetailPage } from './pages/recipeDetailPage/RecipeDetailPage'
import { AddRecipePage } from './pages/addRecipePage/AddRecipePage'
import { Layout } from './components/layout/Layout'

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout><HomePage /></Layout>,
  },
  {
    path: '/recipe/:id',
    element: <Layout><RecipeDetailPage /></Layout>,
  },
  {
    path: '/recipe/add',
    element: <Layout><AddRecipePage /></Layout>,
  },
])

const App = () => {
  return <RouterProvider router={router} />
}

export default App