import { Button } from '@mui/material'
import { styled } from '@mui/material/styles'

const Hero = styled('section')({
  display: 'none',
  '@media (min-width: 768px)': {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: '16px',
    padding: '48px 0',
  },
})

const HeroTitle = styled('h1')({
  fontSize: '48px',
  fontWeight: 700,
  margin: 0,
  color: 'rgb(0, 0, 255)',
})

const HeroSubtitle = styled('p')({
  fontSize: '20px',
  color: '#666',
  margin: '0',
})

const GetStartedButton = styled(Button)({
  marginTop: '16px',
})

interface HeroSectionProps {
  onGetStarted: () => void
}

export const HeroSection = ({ onGetStarted }: HeroSectionProps) => {
  return (
    <Hero>
      <HeroTitle>Save your recipes with ease!</HeroTitle>
      <HeroSubtitle>
        Accessible and customizable cookbook. Free. Made with care.
      </HeroSubtitle>
      <GetStartedButton variant="contained" onClick={onGetStarted}>
        Get Started
      </GetStartedButton>
    </Hero>
  )
}
