import { Button, Card, Stack, Typography } from '@mui/material';
import { Link } from 'react-router-dom';

function CartPage() {
  return (
    <main>
      <Card variant="outlined" sx={{ p: 4, display: 'grid', gap: 2 }}>
        <Stack spacing={1}>
          <Typography variant="h4" component="h2">
            Корзина
          </Typography>
          <Typography>
            Страница корзины находится в разработке. Здесь позже появится список
            выбранных товаров.
          </Typography>
        </Stack>
        <Button component={Link} to="/catalog" variant="contained" sx={{ alignSelf: 'flex-start' }}>
          Вернуться в каталог
        </Button>
      </Card>
    </main>
  );
}

export default CartPage;