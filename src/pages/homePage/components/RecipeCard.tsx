import { Card, Rating } from '@mui/material'
import { styled } from '@mui/material/styles'
import { Link } from 'react-router-dom'
import { Recipe } from '../../../types/api'
import foodImage from '../../../assets/img_small.png'

const CardContainer = styled(Link)({
  display: 'flex',
  padding: '16px',
  gap: '16px',
  textDecoration: 'none',
  color: 'inherit',
})

const Img = styled('img')({
  height: "80px",
  borderRadius: '8px',
  backgroundColor: '#f8f0ff',
})

const Content = styled('div')({
  display: 'flex',
  flexDirection: 'column',
  gap: '4px',
  minWidth: 0,
  flex: 1,
})

const Title = styled('h3')({
  margin: 0,
  fontSize: '16px',
  fontWeight: 600,
  color: "rgb(0,0,255)",
  whiteSpace: 'nowrap',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
})

const Info = styled('div')({
  display: 'flex',
  flexDirection: 'column',
  gap: '4px',
})

const Duration = styled('div')({
  color: '#666',
  fontSize: '14px',
})

const CardWrapper = styled(Card)(({ theme }) => ({
  marginBottom: '16px',
  transition: 'transform 0.2s ease-in-out',
  boxShadow: 'none',
  borderRadius: 0,
  borderBottom: '1px solid #e0e0e0',
  [theme.breakpoints.up('md')]: {
    borderBottom: 'none',
    borderRadius: '4px',
    boxShadow: '0px 2px 1px -1px rgba(0,0,0,0.2), 0px 1px 1px 0px rgba(0,0,0,0.14), 0px 1px 3px 0px rgba(0,0,0,0.12)',
    '&:hover': {
      transform: 'translateY(-2px)',
    },
  },
}))

export const RecipeCard = ({ recipe }: { recipe: Recipe }) => {
  return (
    <CardWrapper elevation={1}>
      <CardContainer to={`/recipe/${recipe.id}`}>
        <Img src={foodImage} alt='Foodpic' />
        <Content>
          <Title>{recipe.name}</Title>
          <Info>
            <Rating 
              value={recipe.score / 5} 
              readOnly 
              sx={{ color: '#FF00FF' }}
            />
            <Duration>
              {recipe.duration} min.
            </Duration>
          </Info>
        </Content>
      </CardContainer>
    </CardWrapper>
  )
}