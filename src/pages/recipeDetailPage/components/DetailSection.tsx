import { Box, Typography, styled } from '@mui/material'

const StyledSection = styled(Box)({
  padding: '24px 16px',
})

const SectionTitle = styled(Typography)({
  color: 'rgb(0, 0, 255)',
  marginTop: '16px',
  marginBottom: '8px',
})

const IngredientsList = styled(Box)({
  paddingLeft: '16px',
  marginBottom: '24px',
  marginTop: 0,
})

interface DetailSectionProps {
  info?: string
  ingredients: string[]
  description: string
}

export const DetailSection = ({ info, ingredients, description }: DetailSectionProps) => {
  return (
    <StyledSection>
      {info && (
        <Typography>{info}</Typography>
      )}
      <SectionTitle variant="h6">Ingredients</SectionTitle>
      <IngredientsList>
        {ingredients.map((ingredient, index) => (
          <Typography component="li" key={index}>{ingredient}</Typography>
        ))}
      </IngredientsList>

      <SectionTitle variant="h6">Instructions</SectionTitle>
      <Typography>{description}</Typography>
    </StyledSection>
  )
}
