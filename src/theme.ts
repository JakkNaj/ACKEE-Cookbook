import { createTheme } from '@mui/material'

export const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: 'rgb(0, 0, 255)',
      dark: 'rgb(0, 0, 200)',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
  },
  components: {
    MuiButton: {
      styleOverrides: {
        contained: {
          backgroundColor: 'rgb(0, 0, 255)',
          '&:hover': {
            backgroundColor: 'rgb(0, 0, 200)',
          },
        },
      },
    },
  },
})