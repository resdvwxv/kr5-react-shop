import {
  Button,
  Card,
  Divider,
  IconButton,
  Paper,
  Stack,
  Typography
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import RemoveIcon from '@mui/icons-material/Remove';
import { Link } from 'react-router-dom';
import { useCart } from '../context/cartContext';
import { formatPrice, getFinalPrice, pluralize } from '../utils/productUtils';

function CartPage() {
  const {
    items,
    totalCount,
    totalAmount,
    totalDiscount,
    changeQuantity,
    removeFromCart,
    clearCart
  } = useCart();

  // Пустое состояние корзины
  if (items.length === 0) {
    return (
      <main>
        <Card variant="outlined" sx={{ p: 4, display: 'grid', gap: 2 }}>
          <Typography variant="h4" component="h2">
            Корзина
          </Typography>
          <Typography>
            Корзина пуста. Добавьте товары в каталоге — они появятся здесь.
          </Typography>
          <Button
            component={Link}
            to="/catalog"
            variant="contained"
            sx={{ alignSelf: 'flex-start' }}
          >
            Перейти в каталог
          </Button>
        </Card>
      </main>
    );
  }

  return (
    <main>
      <Stack spacing={3}>
        <Typography variant="h4" component="h2">
          Корзина — {totalCount} {pluralize(totalCount, 'товар', 'товара', 'товаров')}
        </Typography>

        {/* Список позиций корзины */}
        <Stack spacing={2}>
          {items.map((item) => {
            const finalPrice = getFinalPrice(item);
            const hasDiscount = item.discountPercent > 0;

            return (
              <Paper
                key={item.id}
                variant="outlined"
                sx={{
                  p: 2,
                  display: 'flex',
                  gap: 2,
                  flexWrap: 'wrap',
                  alignItems: 'center'
                }}
              >
                {item.image && (
                  <img
                    src={item.image}
                    alt={item.title}
                    width={72}
                    height={72}
                    style={{
                      objectFit: 'cover',
                      borderRadius: 6,
                      backgroundColor: '#f7f7f7'
                    }}
                  />
                )}
                <Stack sx={{ flex: 1, minWidth: 180 }}>
                  <Typography component="h3" variant="subtitle1">
                    {item.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {formatPrice(item.price)} за штуку
                  </Typography>
                </Stack>

                {/* Счётчик количества */}
                <Stack direction="row" spacing={0.5} sx={{ alignItems: 'center' }}>
                  <IconButton
                    size="small"
                    onClick={() => changeQuantity(item.id, -1)}
                    aria-label={`Уменьшить количество: ${item.title}`}
                  >
                    <RemoveIcon fontSize="small" />
                  </IconButton>
                  <Typography sx={{ minWidth: 32, textAlign: 'center' }}>
                    {item.quantity}
                  </Typography>
                  <IconButton
                    size="small"
                    onClick={() => changeQuantity(item.id, 1)}
                    aria-label={`Увеличить количество: ${item.title}`}
                  >
                    <AddIcon fontSize="small" />
                  </IconButton>
                </Stack>

                {/* Стоимость позиции с учётом скидки */}
                <Stack sx={{ minWidth: 140, alignItems: 'flex-end' }}>
                  <Typography sx={{ fontWeight: 700 }} color={hasDiscount ? 'error.main' : 'text.primary'}>
                    {formatPrice(finalPrice * item.quantity)}
                  </Typography>
                  {hasDiscount && (
                    <Typography variant="body2" color="text.secondary">
                      скидка {item.discountPercent}%
                    </Typography>
                  )}
                </Stack>

                <IconButton
                  color="error"
                  onClick={() => removeFromCart(item.id)}
                  aria-label={`Удалить из корзины: ${item.title}`}
                >
                  <DeleteIcon />
                </IconButton>
              </Paper>
            );
          })}
        </Stack>

        {/* Итоги корзины */}
        <Paper variant="outlined" sx={{ p: 3 }}>
          <Stack spacing={1} sx={{ maxWidth: 420 }}>
            <Typography>
              Товаров: {totalCount}{' '}
              {pluralize(totalCount, 'товар', 'товара', 'товаров')}
            </Typography>
            {totalDiscount > 0 && (
              <Stack
                direction="row"
                sx={{ justifyContent: 'space-between', color: 'error.main' }}
              >
                <Typography>Скидка:</Typography>
                <Typography>−{formatPrice(totalDiscount)}</Typography>
              </Stack>
            )}
            <Divider />
            <Stack direction="row" sx={{ justifyContent: 'space-between' }}>
              <Typography variant="h6">Итого:</Typography>
              <Typography variant="h6">{formatPrice(totalAmount)}</Typography>
            </Stack>
          </Stack>

          <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap', mt: 3 }}>
            <Button component={Link} to="/order" variant="contained">
              Оформить заявку
            </Button>
            <Button variant="outlined" color="error" onClick={clearCart}>
              Очистить корзину
            </Button>
          </Stack>
        </Paper>
      </Stack>
    </main>
  );
}

export default CartPage;