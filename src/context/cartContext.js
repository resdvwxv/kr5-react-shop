import { createContext, useContext } from 'react';

// Контекст корзины. Вынесен отдельно от провайдера, чтобы файл
// с компонентом не смешивал компоненты и хуки (правило
// react/only-export-components) и hot reload работал корректно.
export const CartContext = createContext(null);

// Хук доступа к корзине. Бросает ошибку вне провайдера —
// это подсказывает разработчику о неверном порядке компонентов.
export function useCart() {
  const cart = useContext(CartContext);
  if (!cart) {
    throw new Error('useCart должен использоваться внутри CartProvider');
  }
  return cart;
}