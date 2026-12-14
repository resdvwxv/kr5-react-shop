import { createTheme } from '@mui/material/styles';

// Тема Material UI для всего приложения.
// Палитра и шрифт перенесены из КР №4 (kr4-js-shop/css/style.css, переменные :root):
// --color-primary #0057b8, --color-danger #b00020, --color-success #168a2f,
// фон страницы #cfc4de с паттерном glamorous.svg, шрифт Arial.
export const muiTheme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#0057b8'
    },
    secondary: {
      main: '#003f86'
    },
    success: {
      main: '#168a2f'
    },
    warning: {
      main: '#d97706'
    },
    error: {
      main: '#b00020'
    },
    background: {
      default: '#cfc4de'
    }
  },
  shape: {
    borderRadius: 8
  },
  typography: {
    fontFamily: 'Arial, Helvetica, sans-serif'
  }
});