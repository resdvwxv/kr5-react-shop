import {
  Alert,
  Button,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  Stack,
  Typography
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { Link, useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { getProductById } from '../api/productsApi';
import { useCart } from '../context/cartContext';
import { categoryLabels } from '../data/categories';
import { formatPrice, getFinalPrice } from '../utils/productUtils';

function ProductPage() {
  const { productId } = useParams();
  const { addToCart, items } = useCart();
  const [product, setProduct] = useState(null);
  const [loadState, setLoadState] = useState('loading');
  const [errorMessage, setErrorMessage] = useState('');

  // Загрузка товара через API-слой
  useEffect(() => {
    const controller = new AbortController();

    async function loadProduct() {
      setLoadState('loading');
      setErrorMessage('');

      try {
        const data = await getProductById(productId, {
          signal: controller.signal
        });

        if (!data) {
          setProduct(null);
          setLoadState('empty');
          return;
        }

        setProduct(data);
        setLoadState('ready');
      } catch (error) {
        if (error.name === 'AbortError') {
          return;
        }

        setErrorMessage(error.message || 'Не удалось загрузить товар.');
        setLoadState('error');
      }
    }

    loadProduct();

    return () => {
      controller.abort();
    };
  }, [productId]);

  if (loadState === 'loading') {
    return (
      <main>
        <Stack spacing={2} sx={{ alignItems: 'flex-start' }}>
          <CircularProgress />
          <Typography component="p" role="status">
            Загрузка товара...
          </Typography>
        </Stack>
      </main>
    );
  }

  if (loadState === 'error') {
    return (
      <main>
        <Stack spacing={2}>
          <Alert severity="error">
            Не удалось загрузить товар: {errorMessage}
          </Alert>
          <Button component={Link} to="/catalog" variant="outlined">
            Вернуться в каталог
          </Button>
        </Stack>
      </main>
    );
  }

  if (loadState === 'empty' || !product) {
    return (
      <main>
        <Stack spacing={2}>
          <Typography component="h2" variant="h5">
            Товар не найден
          </Typography>
          <Button component={Link} to="/catalog" variant="contained">
            Вернуться в каталог
          </Button>
        </Stack>
      </main>
    );
  }

  const hasDiscount = product.discountPercent > 0;
  const cartItem = items.find((item) => item.id === product.id);
  const inCartQuantity = cartItem ? cartItem.quantity : 0;

  return (
    <main>
      <Stack spacing={2}>
        <Button
          component={Link}
          to="/catalog"
          variant="text"
          startIcon={<ArrowBackIcon />}
          sx={{ alignSelf: 'flex-start', p: 0 }}
        >
          Назад в каталог
        </Button>
        <Card variant="outlined">
          <CardContent sx={{ display: 'flex', flexWrap: 'wrap', gap: 3 }}>
            {product.image && (
              <img
                src={product.image}
                alt={product.title}
                width={260}
                style={{
                  objectFit: 'cover',
                  borderRadius: 8,
                  backgroundColor: '#f7f7f7'
                }}
              />
            )}
            <Stack spacing={1.5} sx={{ flex: 1, minWidth: 240 }}>
              <Typography component="h2" variant="h5">
                {product.title}
              </Typography>
              <Chip
                label={categoryLabels[product.category] || product.category}
                size="small"
                sx={{ alignSelf: 'flex-start' }}
              />
              <Typography>{product.description}</Typography>
              {/* Цена со скидкой: итоговая красным, старая — зачёркнутая (стиль КР №4) */}
              {hasDiscount ? (
                <Stack direction="row" spacing={1} sx={{ alignItems: 'baseline' }}>
                  <Typography variant="h6" component="p" color="error.main">
                    Цена: {formatPrice(getFinalPrice(product))}
                  </Typography>
                  <Typography
                    component="span"
                    color="text.secondary"
                    sx={{ textDecoration: 'line-through' }}
                  >
                    {formatPrice(product.price)}
                  </Typography>
                </Stack>
              ) : (
                <Typography variant="h6" component="p">
                  Цена: {formatPrice(product.price)}
                </Typography>
              )}
              <Typography>Рейтинг: ⭐ {product.rating}</Typography>
              <Typography>
                Статус: {product.isAvailable ? 'В наличии' : 'Нет в наличии'}
              </Typography>
              <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap' }}>
                <Button
                  variant="contained"
                  disabled={!product.isAvailable}
                  onClick={() => addToCart(product)}
                >
                  {product.isAvailable
                    ? inCartQuantity > 0
                      ? `В корзине: ${inCartQuantity}. Добавить ещё`
                      : 'Добавить в корзину'
                    : 'Нет в наличии'}
                </Button>
                <Button component={Link} to="/cart" variant="outlined">
                  Перейти в корзину
                </Button>
                <Button component={Link} to="/order" variant="text">
                  Оставить заявку
                </Button>
              </Stack>
            </Stack>
          </CardContent>
        </Card>
      </Stack>
    </main>
  );
}

export default ProductPage;