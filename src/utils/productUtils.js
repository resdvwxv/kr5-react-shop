// Функции обработки товаров.
// Не зависят от React: принимают данные и возвращают новый результат.
// Логика перенесена из КР №4 (kr4-js-shop/js/data.js).

// Поиск по названию
export function searchProducts(products, query) {
  const normalizedQuery = query.trim().toLowerCase();
  if (normalizedQuery === '') {
    return products;
  }
  return products.filter((product) =>
    product.title.toLowerCase().includes(normalizedQuery)
  );
}

// Фильтрация по категории
export function filterProductsByCategory(products, category) {
  if (category === 'all') {
    return products;
  }
  return products.filter((product) => product.category === category);
}

// Сортировка: по цене или названию. Выполняется на копии массива.
export function sortProducts(products, sortType) {
  const productsCopy = [...products];
  if (sortType === 'price-asc') {
    return productsCopy.sort((a, b) => a.price - b.price);
  }
  if (sortType === 'price-desc') {
    return productsCopy.sort((a, b) => b.price - a.price);
  }
  if (sortType === 'title-asc') {
    return productsCopy.sort((a, b) => a.title.localeCompare(b.title, 'ru'));
  }
  return productsCopy;
}

// Комбинирование: поиск + фильтр + сортировка
export function getPreparedProducts(products, query, category, sortType) {
  let result = [...products];
  result = searchProducts(result, query);
  result = filterProductsByCategory(result, category);
  result = sortProducts(result, sortType);
  return result;
}

// Форматирование цены (перенесено из КР №4, js/data.js formatPrice)
export function formatPrice(price) {
  return `${price.toLocaleString('ru-RU')} кукичей`;
}

// Итоговая цена с учётом скидки (перенесено из КР №4, calculateFinalPrice)
export function getFinalPrice(product) {
  const discountPercent = product.discountPercent || 0;
  return Math.round(product.price * (1 - discountPercent / 100));
}

// Склонение слов: 1 товар, 2 товара, 5 товаров (перенесено из КР №4, js/catalog.js)
export function pluralize(count, one, few, many) {
  const abs = Math.abs(count) % 100;
  const lastDigit = abs % 10;
  if (abs > 10 && abs < 20) return many;
  if (lastDigit > 1 && lastDigit < 5) return few;
  if (lastDigit === 1) return one;
  return many;
}
