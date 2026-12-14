import { Alert, Box } from '@mui/material';
import ProductCard from './ProductCard';

function ProductList({ products, onAddToCart }) {
  if (products.length === 0) {
    return <Alert severity="info">По выбранным условиям товары не найдены.</Alert>;
  }

  return (
    <Box component="section" aria-label="Список товаров">
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: 3
        }}
      >
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={onAddToCart}
          />
        ))}
      </Box>
    </Box>
  );
}

export default ProductList;
