import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Paper,
  Stack,
  Typography
} from '@mui/material';
import StorefrontIcon from '@mui/icons-material/Storefront';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import { getProducts } from '../api/productsApi';
import ProductList from '../components/ProductList';

const POPULAR_COUNT = 3;

function HomePage() {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  // Загрузка товаров для блока «Популярные товары» через API-слой
  useEffect(() => {
    const controller = new AbortController();

    async function loadProducts() {
      try {
        const loadedProducts = await getProducts({
          signal: controller.signal
        });
        setProducts(loadedProducts);
      } catch (err) {
        if (err.name === 'AbortError') {
          return;
        }
        setError(err.message || 'Не удалось загрузить товары.');
      } finally {
        setIsLoading(false);
      }
    }

    loadProducts();
    return () => {
      controller.abort();
    };
  }, []);

  // Популярные товары: топ по рейтингу (детерминированно, в отличие от случайной выборки в КР №4)
  const popularProducts = [...products]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, POPULAR_COUNT);

  return (
    <main>
      <Stack spacing={4}>
        {/* Hero-блок с затемнением поверх фото — как .hero в КР №4 */}
        <Box
          sx={{
            position: 'relative',
            borderRadius: 3,
            overflow: 'hidden',
            backgroundImage: 'url(/images/witches.webp)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            color: '#fff'
          }}
        >
          <Box
            sx={{
              position: 'absolute',
              inset: 0,
              bgcolor: 'rgba(0, 0, 0, 0.45)'
            }}
          />
          <Box
            sx={{
              position: 'relative',
              p: { xs: 3, md: 6 },
              maxWidth: 640,
              display: 'grid',
              gap: 2
            }}
          >
            <Typography variant="h3" component="h2">
              Beyond Shop
            </Typography>
            <Typography>
              Учебный интернет-магазин товаров из Сумеречной рощи: от Шапца и
              Битубиса до зелий Вальтасара и подводного Гоши. Поиск, фильтры,
              сортировка, страница товара и корзина — всё в одном SPA на React.
            </Typography>
            <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap' }}>
              <Button
                component={Link}
                to="/catalog"
                variant="contained"
                startIcon={<StorefrontIcon />}
                sx={{
                  bgcolor: '#fff',
                  color: 'primary.main',
                  '&:hover': { bgcolor: '#eef5ff' }
                }}
              >
                Перейти в каталог
              </Button>
              <Button
                component={Link}
                to="/order"
                variant="outlined"
                startIcon={<ShoppingCartIcon />}
                sx={{
                  color: '#fff',
                  borderColor: '#fff',
                  '&:hover': {
                    borderColor: '#fff',
                    bgcolor: 'rgba(255, 255, 255, 0.1)'
                  }
                }}
              >
                Оставить заявку
              </Button>
            </Stack>
          </Box>
        </Box>

        {/* Популярные товары */}
        <Box>
          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            spacing={2}
            sx={{
              mb: 3,
              justifyContent: 'space-between',
              alignItems: { xs: 'flex-start', sm: 'center' }
            }}
          >
            <Typography variant="h4" component="h2">
              Популярные товары
            </Typography>
            <Button component={Link} to="/catalog" variant="outlined">
              Весь каталог
            </Button>
          </Stack>

          {isLoading && (
            <Stack spacing={2} sx={{ alignItems: 'flex-start' }}>
              <CircularProgress />
              <Typography component="p" role="status">
                Загрузка товаров...
              </Typography>
            </Stack>
          )}

          {error && <Alert severity="error">Не удалось загрузить товары: {error}</Alert>}

          {!isLoading && !error && (
            <ProductList
              products={popularProducts}
              emptyMessage="Товары пока не найдены."
            />
          )}
        </Box>

        {/* Краткая информация о проекте */}
        <Paper variant="outlined" sx={{ p: 3, display: 'grid', gap: 1 }}>
          <Typography variant="h5" component="h2">
            О проекте
          </Typography>
          <Typography color="text.secondary">
            Beyond Shop — учебное SPA-приложение контрольной работы №5 по
            дисциплине «Фронтенд и бэкенд разработка». Проект продолжает
            предметную область КР №1–4: тот же каталог товаров из Сумеречной
            рощи, переведённый в компонентную архитектуру React. Добавленные
            товары сохраняются в корзине браузера (localStorage) и не теряются
            при перезагрузке страницы.
          </Typography>
        </Paper>
      </Stack>
    </main>
  );
}

export default HomePage;