import { Box, IconButton, Typography, styled } from '@mui/material'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import AddIcon from '@mui/icons-material/Add'

const StyledHeader = styled(Box)({
  position: 'relative',
  height: '300px',
  width: '100%',
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  backgroundImage: 'url(/src/assets/img_small.png)',
  display: 'flex',
  alignItems: 'flex-start',
  justifyContent: 'space-between',
  padding: '16px',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
  }
})

const NavigationButton = styled(IconButton)({
  color: 'white',
  position: 'relative',
  zIndex: 1,
})

const RecipeTitle = styled(Typography)({
  position: 'absolute',
  bottom: '24px',
  left: '16px',
  color: 'white',
  textShadow: '2px 2px 4px rgba(0,0,0,0.5)',
  zIndex: 1,
})

interface HeaderSectionProps {
  title: string
  onBackClick: () => void
  onAddClick: () => void
}

export const HeaderSection = ({ title, onBackClick, onAddClick }: HeaderSectionProps) => {
  return (
    <StyledHeader>
      <NavigationButton onClick={onBackClick}>
        <ArrowBackIcon />
      </NavigationButton>
      <NavigationButton onClick={onAddClick}>
        <AddIcon />
      </NavigationButton>
      <RecipeTitle variant="h4">{title}</RecipeTitle>
    </StyledHeader>
  )
}
