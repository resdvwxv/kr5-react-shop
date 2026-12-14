import { Alert, Box } from '@mui/material';
import ProductCard from './ProductCard';

function ProductList({
  products,
  emptyMessage = 'По выбранным условиям товары не найдены.'
}) {
  if (products.length === 0) {
    return <Alert severity="info">{emptyMessage}</Alert>;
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
          <ProductCard key={product.id} product={product} />
        ))}
      </Box>
    </Box>
  );
}

export default ProductList;