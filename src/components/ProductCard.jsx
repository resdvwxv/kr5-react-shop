import { categoryLabels } from '../data/products';

function ProductCard({ product, onAddToCart }) {
  const formattedPrice = `${product.price.toLocaleString('ru-RU')} кукичей`;

  return (
    <article className="product-card">
      {product.image && (
        <img
          className="product-card__image"
          src={product.image}
          alt={product.title}
          loading="lazy"
        />
      )}
      <div className="product-card__body">
        {product.badge && <span className="product-card__badge">{product.badge}</span>}
        <h3 className="product-card__title">{product.title}</h3>
        <p className="product-card__category">
          {categoryLabels[product.category] || product.category}
        </p>
        {product.shortDescription && (
          <p className="product-card__short-description">{product.shortDescription}</p>
        )}
        <p className="product-card__price">Цена: {formattedPrice}</p>
        <p className="product-card__rating">Рейтинг: ⭐ {product.rating}</p>
        <p className="product-card__status">
          {product.isAvailable ? 'В наличии' : 'Нет в наличии'}
        </p>
        <button
          className="product-card__button"
          type="button"
          disabled={!product.isAvailable}
          onClick={() => onAddToCart(product)}
        >
          {product.isAvailable ? 'Добавить' : 'Недоступно'}
        </button>
      </div>
    </article>
  );
}

export default ProductCard;
