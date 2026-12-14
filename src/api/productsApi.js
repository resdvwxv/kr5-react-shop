// API-слой для получения товаров.
// Компоненты не знают, откуда приходят данные: из mock-файла или backend API.
// При подключении backend достаточно заменить PRODUCTS_URL на '/api/products'.

const PRODUCTS_URL = '/products.json';

// Универсальная функция запроса: fetch + проверка response.ok + парсинг JSON.
// fetch() не считает ответы 404/500 ошибкой, поэтому проверяем response.ok сами.
async function requestJson(url, options = {}) {
  const response = await fetch(url, options);
  if (!response.ok) {
    throw new Error(`Ошибка HTTP: ${response.status}`);
  }
  return response.json();
}

// Загрузка списка товаров.
export async function getProducts(options = {}) {
  return requestJson(PRODUCTS_URL, options);
}

// Загрузка одного товара по id.
// Отдельного endpoint пока нет: загружаем список и ищем товар по id.
// В будущем функцию можно заменить на запрос GET /api/products/:id.
export async function getProductById(productId, options = {}) {
  const products = await getProducts(options);
  const numericProductId = Number(productId);
  return products.find((product) => product.id === numericProductId) || null;
}
