import { CircularProgress, styled } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import { useGetRecipes } from '../../hooks/api/queries/useGetRecipes'
import { HeroSection } from './components/HeroSection'
import { RecipesSection } from './components/RecipesSection'

const LoadingContainer = styled('div')({
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  minHeight: '200px',
})

export const HomePage = () => {
  const navigate = useNavigate()
  const { data: recipes, isLoading } = useGetRecipes()

  const handleAddRecipe = () => {
    navigate('/recipe/add')
  }

  if (isLoading) {
    return (
      <LoadingContainer>
        <CircularProgress />
      </LoadingContainer>
    )
  }

  return (
    <>
      <HeroSection onGetStarted={handleAddRecipe} />
      <RecipesSection recipes={recipes || []} onAddRecipe={handleAddRecipe} />
    </>
  )
}