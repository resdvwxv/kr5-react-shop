import { Link } from 'react-router-dom';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import StorefrontIcon from '@mui/icons-material/Storefront';
import { Button, Card, Stack, Typography } from '@mui/material';

function HomePage() {
  return (
    <main>
      <Card elevation={2} sx={{ p: 4, display: 'grid', gap: 2 }}>
        <Stack spacing={1} sx={{ maxWidth: 620 }}>
          <Typography variant="h4" component="h2">
            Добро пожаловать в Beyond Shop
          </Typography>
          <Typography>
            Beyond Shop — учебный интернет-магазин на React. Здесь продаются
            товары из Сумеречной рощи: от Шапца и Битубиса до зелий Вальтасара
            и подводного Гоши.
          </Typography>
          <Typography>
            Откройте каталог, чтобы найти товары, поискать по названию, отфильтровать
            по категории или отсортировать по цене. Страница товара содержит
            подробную информацию о выбранном товаре.
          </Typography>
        </Stack>
        <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap' }}>
          <Button
            component={Link}
            to="/catalog"
            variant="contained"
            startIcon={<StorefrontIcon />}
          >
            Перейти в каталог
          </Button>
          <Button
            component={Link}
            to="/order"
            variant="outlined"
            startIcon={<ShoppingCartIcon />}
          >
            Оставить заявку
          </Button>
        </Stack>
      </Card>
    </main>
  );
}

export default HomePage;