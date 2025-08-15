import { Box, Rating, Typography, styled } from '@mui/material'
import AccessTimeIcon from '@mui/icons-material/AccessTime'

const RatingSection = styled(Box)({
  backgroundColor: '#FF69B4',
  padding: '16px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  color: 'white',
})

const FlexBox = styled(Box)({
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
})

interface RecipeRatingSectionProps {
  score: number
  duration: number
}

export const RecipeRatingSection = ({ score, duration }: RecipeRatingSectionProps) => {
  return (
    <RatingSection>
      <FlexBox>
        <Rating 
          value={score} 
          readOnly 
          sx={{ 
            '& .MuiRating-icon': { 
              color: 'white' 
            } 
          }} 
        />
      </FlexBox>
      <FlexBox>
        <AccessTimeIcon />
        <Typography>{duration} min.</Typography>
      </FlexBox>
    </RatingSection>
  )
}