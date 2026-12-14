import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import {
  AppBar,
  Badge,
  Box,
  Button,
  Toolbar,
  Typography
} from '@mui/material';
import { NavLink } from 'react-router-dom';
import { useCart } from '../context/cartContext';

function Header() {
  // Активный маршрут показываем вариант contained, остальные — text
  const getButtonVariant = ({ isActive }) => (isActive ? 'contained' : 'text');
  const { totalCount } = useCart();

  return (
    <AppBar position="sticky">
      <Toolbar sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
        <Box sx={{ flexGrow: 1 }}>
          <Typography variant="h6" component="h1">
            Beyond Shop
          </Typography>
          <Typography variant="body2" sx={{ opacity: 0.85 }}>
            Учебный интернет-магазин на React. Goods from the Twilight Grove.
          </Typography>
        </Box>
        <Button
          component={NavLink}
          to="/"
          end
          color="inherit"
          variant={getButtonVariant}
        >
          Главная
        </Button>
        <Button
          component={NavLink}
          to="/catalog"
          color="inherit"
          variant={getButtonVariant}
        >
          Каталог
        </Button>
        <Button
          component={NavLink}
          to="/order"
          color="inherit"
          variant={getButtonVariant}
        >
          Заявка
        </Button>
        <Button
          component={NavLink}
          to="/cart"
          color="inherit"
          variant={getButtonVariant}
          startIcon={
            <Badge badgeContent={totalCount} color="error">
              <ShoppingCartIcon />
            </Badge>
          }
        >
          Корзина
        </Button>
      </Toolbar>
    </AppBar>
  );
}

export default Header;
