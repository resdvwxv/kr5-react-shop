import {
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  CardMedia,
  Chip,
  Stack,
  Typography
} from '@mui/material';
import { Link } from 'react-router-dom';
import { categoryLabels } from '../data/categories';
import { useCart } from '../context/cartContext';
import { formatPrice, getFinalPrice } from '../utils/productUtils';

function ProductCard({ product }) {
  const { addToCart, items } = useCart();
  const cartItem = items.find((item) => item.id === product.id);
  const inCartQuantity = cartItem ? cartItem.quantity : 0;
  const hasDiscount = product.discountPercent > 0;

  return (
    <Card
      variant="outlined"
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        // Подсветка рамки при наведении — как .product-card:hover в КР №4
        transition: 'border-color 0.2s, box-shadow 0.2s',
        '&:hover': {
          borderColor: 'primary.main',
          boxShadow: '0 4px 12px rgba(0, 87, 184, 0.15)'
        }
      }}
    >
      {product.image && (
        <CardMedia
          component="img"
          height="180"
          image={product.image}
          alt={product.title}
          sx={{ objectFit: 'cover', bgcolor: 'action.disabledBackground' }}
        />
      )}
      <CardContent sx={{ flexGrow: 1 }}>
        <Stack direction="row" spacing={1} useFlexGap sx={{ mb: 1, flexWrap: 'wrap' }}>
          {product.badge && <Chip label={product.badge} color="error" size="small" />}
          <Chip
            label={categoryLabels[product.category] || product.category}
            size="small"
            variant="outlined"
          />
        </Stack>
        <Typography variant="h6" component="h3" gutterBottom>
          {product.title}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          {product.shortDescription}
        </Typography>
        {/* Цена со скидкой: итоговая красным, старая — зачёркнутая (стиль КР №4) */}
        {hasDiscount ? (
          <Stack direction="row" spacing={1} sx={{ mb: 1, alignItems: 'baseline' }}>
            <Typography variant="h6" component="p" color="error.main">
              {formatPrice(getFinalPrice(product))}
            </Typography>
            <Typography
              component="span"
              variant="body2"
              color="text.secondary"
              sx={{ textDecoration: 'line-through' }}
            >
              {formatPrice(product.price)}
            </Typography>
          </Stack>
        ) : (
          <Typography variant="h6" component="p" sx={{ mb: 1 }}>
            {formatPrice(product.price)}
          </Typography>
        )}
        <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap' }}>
          <Chip
            label={product.isAvailable ? 'В наличии' : 'Нет в наличии'}
            color={product.isAvailable ? 'success' : 'default'}
            size="small"
          />
          <Chip
            label={`Рейтинг ${product.rating}`}
            color="secondary"
            size="small"
            variant="outlined"
          />
          {inCartQuantity > 0 && (
            <Chip
              label={`В корзине: ${inCartQuantity}`}
              color="primary"
              size="small"
              variant="outlined"
            />
          )}
        </Stack>
      </CardContent>
      <CardActions sx={{ px: 2, pb: 2 }}>
        <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
          <Button
            component={Link}
            to={`/catalog/${product.id}`}
            size="small"
            variant="outlined"
          >
            Подробнее
          </Button>
          <Button
            size="small"
            variant="contained"
            disabled={!product.isAvailable}
            onClick={() => addToCart(product)}
          >
            {product.isAvailable ? 'В корзину' : 'Недоступно'}
          </Button>
        </Box>
      </CardActions>
    </Card>
  );
}

export default ProductCard;