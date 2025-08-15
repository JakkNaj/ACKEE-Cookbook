import { Box, Container, Typography, styled } from '@mui/material'
import { useParams, useNavigate } from 'react-router-dom'
import { useGetRecipeDetail } from '../../hooks/api/queries/useGetRecipeDetail'
import { RateRecipe } from './components/RateRecipe'
import { HeaderSection } from './components/HeaderSection'
import { RecipeRatingSection } from './components/RecipeRatingSection'
import { DetailSection } from './components/DetailSection'

const StyledContainer = styled(Container)({
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  minHeight: '100vh',
})

export const RecipeDetailPage = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { data: recipe, isLoading, isError } = useGetRecipeDetail(id!)

  if (isLoading || isError || !recipe) {
    return (
      <StyledContainer>
        <Typography variant="h6">
          {isLoading ? 'Loading...' : isError ? 'Error loading recipe' : 'Recipe not found'}
        </Typography>
      </StyledContainer>
    )
  }

  const handleBack = () => {
    navigate(-1)
  }

  const handleAddRecipe = () => {
    navigate('/recipe/add')
  }

  return (
    <Box>
      <HeaderSection 
        title={recipe.name}
        onBackClick={handleBack}
        onAddClick={handleAddRecipe}
      />

      <RecipeRatingSection 
        score={recipe.score}
        duration={recipe.duration}
      />

      <DetailSection 
        info={recipe.info}
        ingredients={recipe.ingredients}
        description={recipe.description}
      />

      <RateRecipe recipeId={recipe.id} />
    </Box>
  )
}
