import {
  useEffect,
  useMemo,
  useState
} from 'react';
import { CartContext } from './cartContext';
import { getFinalPrice } from '../utils/productUtils';

const CART_STORAGE_KEY = 'kr5-react-shop-cart';

// Чтение корзины из localStorage.
// Повреждённые данные удаляем, чтобы приложение не падало при следующем запуске.
function readCartFromStorage() {
  try {
    const savedCart = localStorage.getItem(CART_STORAGE_KEY);
    if (!savedCart) {
      return [];
    }
    const parsedCart = JSON.parse(savedCart);
    return Array.isArray(parsedCart) ? parsedCart : [];
  } catch {
    localStorage.removeItem(CART_STORAGE_KEY);
    return [];
  }
}

// Провайдер корзины. Хранит массив позиций { id, title, price,
// discountPercent, image, quantity } и синхронизирует его с localStorage.
// Состояние доступно любым компонентам через хук useCart().
export function CartProvider({ children }) {
  // Lazy initializer: корзина читается из localStorage только при первом рендере
  const [items, setItems] = useState(readCartFromStorage);

  // Синхронизация корзины с localStorage при каждом изменении
  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  // Добавление товара: если товар уже в корзине — увеличиваем quantity,
  // иначе добавляем новую позицию с количеством 1
  function addToCart(product) {
    setItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.id === product.id);
      if (existingItem) {
        return prevItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [
        ...prevItems,
        {
          id: product.id,
          title: product.title,
          price: product.price,
          discountPercent: product.discountPercent || 0,
          image: product.image,
          quantity: 1
        }
      ];
    });
  }

  // Удаление позиции целиком
  function removeFromCart(productId) {
    setItems((prevItems) =>
      prevItems.filter((item) => item.id !== productId)
    );
  }

  // Изменение количества на delta (+1 / -1).
  // Позиция с нулевым или отрицательным количеством удаляется.
  function changeQuantity(productId, delta) {
    setItems((prevItems) =>
      prevItems
        .map((item) =>
          item.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  function clearCart() {
    setItems([]);
  }

  // Вычисляемые значения: пересчитываются только при изменении items
  const cartSummary = useMemo(() => {
    let totalCount = 0;
    let totalAmount = 0;
    let totalDiscount = 0;

    for (const item of items) {
      const finalPrice = getFinalPrice(item);
      totalCount += item.quantity;
      totalAmount += finalPrice * item.quantity;
      totalDiscount += (item.price - finalPrice) * item.quantity;
    }

    return { totalCount, totalAmount, totalDiscount };
  }, [items]);

  const cartValue = useMemo(
    () => ({
      items,
      addToCart,
      removeFromCart,
      changeQuantity,
      clearCart,
      ...cartSummary
    }),
    [items, cartSummary]
  );

  return <CartContext.Provider value={cartValue}>{children}</CartContext.Provider>;
}