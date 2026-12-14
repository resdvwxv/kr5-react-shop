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
import { getPreparedProducts } from '../utils/productUtils';

const ADDED_COUNT_STORAGE_KEY = 'kr5-react-shop-added-count';

function CatalogPage() {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  // Изменяем, чтобы перезапустить эффект загрузки (кнопка «Попробовать снова»)
  const [reloadKey, setReloadKey] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortType, setSortType] = useState('default');
  // Lazy initializer: читаем сохранённый счётчик только при первом рендере
  const [addedCount, setAddedCount] = useState(() => {
    const savedCount = localStorage.getItem(ADDED_COUNT_STORAGE_KEY);
    if (!savedCount) {
      return 0;
    }
    return Number(savedCount) || 0;
  });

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

  // Сохраняем счётчик добавленных товаров в localStorage
  useEffect(() => {
    localStorage.setItem(ADDED_COUNT_STORAGE_KEY, String(addedCount));
  }, [addedCount]);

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

  function handleAddToCart(product) {
    console.log(`Товар добавлен: ${product.title}`);
    setAddedCount((prevCount) => prevCount + 1);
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
            Добавлено товаров: <strong>{addedCount}</strong>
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
        <ProductList
          products={visibleProducts}
          onAddToCart={handleAddToCart}
        />
      </Stack>
    </main>
  );
}

export default CatalogPage;
