import { IconButton } from '@mui/material'
import { Add as AddIcon } from '@mui/icons-material'
import { styled } from '@mui/material/styles'
import { Recipe } from '../../../types/api'
import { RecipeCard } from './RecipeCard'

const RecipesWrapper = styled('div')({
  display: 'flex',
  justifyContent: 'center',
})

const StyledSection = styled('section')({
  maxWidth: '1200px',
  marginTop: '24px',
  padding: '0 16px',
  '@media (min-width: 768px)': {
    marginTop: '48px',
  },
})

const RecipesHeader = styled('div')({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: '24px',
  paddingBottom: '12px',
  borderBottom: '1px solid #e0e0e0',
})

const RecipesTitle = styled('h2')({
  fontSize: '24px',
  fontWeight: 600,
  margin: 0,
  color: '#333',
  '@media (min-width: 768px)': {
    fontSize: '32px',
  },
})

const AddButton = styled(IconButton)({
  color: 'rgb(0, 0, 255)',
  '&:hover': {
    backgroundColor: 'rgba(0, 0, 255, 0.1)',
  },
})

const EmptyState = styled('div')({
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  minHeight: '200px',
  textAlign: 'center',
  color: '#666',
})

const RecipeList = styled('div')({
  display: 'grid',
  gap: '16px',
  '@media (min-width: 768px)': {
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '24px',
  },
  '@media (min-width: 1024px)': {
    gridTemplateColumns: 'repeat(3, 1fr)',
  },
})

interface RecipesSectionProps {
  recipes: Recipe[]
  onAddRecipe: () => void
}

export const RecipesSection = ({ recipes, onAddRecipe }: RecipesSectionProps) => {
  return (
    <RecipesWrapper>
      <StyledSection>
        <RecipesHeader>
          <RecipesTitle>Recipes</RecipesTitle>
          <AddButton
            color="primary"
            onClick={onAddRecipe}
            aria-label="add recipe"
            size="large"
          >
            <AddIcon />
          </AddButton>
        </RecipesHeader>

        {!recipes?.length ? (
          <EmptyState>
            No recipes present, go ahead and create one!
          </EmptyState>
        ) : (
          <RecipeList>
            {recipes.map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </RecipeList>
        )}
      </StyledSection>
    </RecipesWrapper>
  )
}
