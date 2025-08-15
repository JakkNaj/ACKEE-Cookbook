import { Box, Button, Rating, Typography, styled } from '@mui/material'
import { useState, useEffect } from 'react'
import Cookies from 'js-cookie'
import DeleteIcon from '@mui/icons-material/Delete'

const RateSection = styled(Box)({
  backgroundColor: 'rgb(0, 0, 255)',
  padding: '24px',
  color: 'white',
  textAlign: 'center',
})

const RatingContainer = styled(Box)({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
})

const ClearButton = styled(Button)({
  color: 'white',
  minWidth: 'auto',
  padding: '4px',
  marginLeft: '8px',
  '& .MuiSvgIcon-root': {
    fontSize: '16px',
  },
})

interface RateRecipeProps {
  recipeId: string
}

const COOKIE_PREFIX = 'recipe_rating_'

export const RateRecipe = ({ recipeId }: RateRecipeProps) => {
  const [userRating, setUserRating] = useState<number | null>(null)
  const cookieKey = `${COOKIE_PREFIX}${recipeId}`

  useEffect(() => {
    const savedRating = Cookies.get(cookieKey)
    if (savedRating) {
      setUserRating(Number(savedRating))
    }
  }, [cookieKey])

  const handleRating = (newValue: number | null) => {
    if (newValue && !userRating) {
      setUserRating(newValue)
      Cookies.set(cookieKey, String(newValue), { expires: 365 })
    }
  }

  const handleClearRating = () => {
    setUserRating(null)
    Cookies.remove(cookieKey)
  }

  if (userRating) {
    return (
      <RateSection>
        <Typography variant="h6" gutterBottom>Your rating</Typography>
        <RatingContainer>
          <Rating 
            size="large"
            value={userRating}
            readOnly
            sx={{ 
              '& .MuiRating-icon': { 
                color: 'white' 
              } 
            }}
          />
          <ClearButton onClick={handleClearRating}>
            <DeleteIcon />
          </ClearButton>
        </RatingContainer>
      </RateSection>
    )
  }

  return (
    <RateSection>
      <Typography variant="h6" gutterBottom>Rate this recipe</Typography>
      <Rating 
        size="large"
        value={userRating}
        onChange={(_, newValue) => handleRating(newValue)}
        sx={{ 
          '& .MuiRating-icon': { 
            color: 'white' 
          } 
        }}
      />
    </RateSection>
  )
}