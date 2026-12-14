import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Stack,
  Typography
} from '@mui/material';
import { useEffect, useState } from 'react';
import { getProducts } from '../api/productsApi';
import CatalogControls from '../components/CatalogControls';
import ProductList from '../components/ProductList';
import { useCart } from '../context/cartContext';
import { getPreparedProducts, pluralize } from '../utils/productUtils';

function CatalogPage() {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  // Изменяем, чтобы перезапустить эффект загрузки (кнопка «Попробовать снова»)
  const [reloadKey, setReloadKey] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortType, setSortType] = useState('default');
  const { totalCount } = useCart();

  // Загрузка товаров через API-слой.
  // AbortController отменяет незавершённый запрос при размонтировании.
  useEffect(() => {
    const controller = new AbortController();

    async function loadProducts() {
      try {
        setIsLoading(true);
        setError('');
        const loadedProducts = await getProducts({
          signal: controller.signal
        });
        setProducts(loadedProducts);
      } catch (err) {
        // Ошибку отмены не показываем: запрос отменили намеренно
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
  }, [reloadKey]);

  // Производный список: вычисляется из загруженных данных при каждом рендере
  const visibleProducts = getPreparedProducts(
    products,
    searchQuery,
    selectedCategory,
    sortType
  );

  function handleRetry() {
    setReloadKey((prevKey) => prevKey + 1);
  }

  if (isLoading) {
    return (
      <main>
        <Stack spacing={2} sx={{ alignItems: 'flex-start' }}>
          <CircularProgress />
          <Typography component="p" role="status">
            Загрузка товаров...
          </Typography>
        </Stack>
      </main>
    );
  }

  if (error) {
    return (
      <main>
        <Stack spacing={2} sx={{ alignItems: 'flex-start' }}>
          <Alert severity="error">Не удалось загрузить каталог: {error}</Alert>
          <Button variant="contained" type="button" onClick={handleRetry}>
            Попробовать снова
          </Button>
        </Stack>
      </main>
    );
  }

  return (
    <main>
      <Stack spacing={3}>
        <Box>
          <Typography variant="h4" component="h2" gutterBottom>
            Каталог товаров
          </Typography>
          <Typography>
            Найдено товаров: <strong>{visibleProducts.length}</strong>
          </Typography>
          <Typography>
            В корзине: <strong>{totalCount}</strong>{' '}
            {pluralize(totalCount, 'товар', 'товара', 'товаров')}
          </Typography>
        </Box>
        <CatalogControls
          searchQuery={searchQuery}
          selectedCategory={selectedCategory}
          sortType={sortType}
          onSearchChange={setSearchQuery}
          onCategoryChange={setSelectedCategory}
          onSortChange={setSortType}
        />
        <ProductList products={visibleProducts} />
      </Stack>
    </main>
  );
}

export default CatalogPage;