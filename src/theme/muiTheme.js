import { createTheme } from '@mui/material/styles';

// Тема Material UI для всего приложения.
// Цвета подобраны под прежний стиль проекта (синий акцент, фиолетовый — второй).
export const muiTheme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#2563eb'
    },
    secondary: {
      main: '#7c3aed'
    },
    success: {
      main: '#15803d'
    },
    warning: {
      main: '#d97706'
    },
    error: {
      main: '#b91c1c'
    },
    background: {
      default: '#f8fafc'
    }
  },
  shape: {
    borderRadius: 10
  },
  typography: {
    fontFamily:
      'system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
  }
});
