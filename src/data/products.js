// Учебные товары интернет-магазина Beyond Shop.
// Перенесены из КР №4 (kr4-js-shop/js/products.json).
// Позже этот массив можно будет заменить загрузкой из products.json или backend API.

export const products = [
  {
    id: 1,
    title: 'Шапец',
    category: 'accessories',
    price: 5000,
    discountPercent: 0,
    rating: 4.9,
    isAvailable: true,
    shortDescription: 'Символ стиля и статуса в Сумеречной роще',
    description:
      'Больше чем просто головной убор — абсолютный символ стиля и статуса в Сумеречной роще. Дарит носителям свободный проход мимо Подмыхана и уважение самой Алифтины.',
    image: '/images/Shapec.webp',
    badge: 'Хит'
  },
  {
    id: 2,
    title: 'Битубис',
    category: 'electronics',
    price: 2500,
    discountPercent: 0,
    rating: 4.5,
    isAvailable: false,
    shortDescription: 'Маркер надёжности и личной эффективности',
    description:
      'Обязательный атрибут для тех, с кем можно иметь дело в Медном граде. Главный показатель личной эффективности и надёжности от Большого Алмаза.',
    image: '/images/Bitubisas.webp'
  },
  {
    id: 3,
    title: 'Морковные пятки',
    category: 'food',
    price: 800,
    discountPercent: 0,
    rating: 4.2,
    isAvailable: true,
    shortDescription: 'Гастрономическое открытие от бабы Жули',
    description:
      'Признанная классика высокой кухни прямиком с огорода бабы Жули. Подаются свежими или запечёнными; при сборе издают звонкий хохот.',
    image: '/images/Morkovniy_piatky.webp',
    badge: 'Новинка'
  },
  {
    id: 4,
    title: 'Алмазные соленья',
    category: 'food',
    price: 1500,
    discountPercent: 10,
    rating: 4.9,
    isAvailable: true,
    shortDescription: 'Деликатес высшей пробы для истинных эстетов',
    description:
      'Фирменный деликатес дядюшки Фантасмогора для истинных эстетов и «сыворотки общества». Поставляется в герметичной банке с гравировкой — лучший гостинец для ужина у господина Кривина.',
    image: '/images/diamond_pickles.webp'
  },
  {
    id: 5,
    title: 'Кашка для запоминания',
    category: 'potions',
    price: 450,
    discountPercent: 0,
    rating: 4.7,
    isAvailable: true,
    shortDescription: 'Ноотропный эликсир от доктора Листа',
    description:
      'Авторское средство от доктора Листа для борьбы с недолговечной памятью. Помогает навсегда запомнить маршруты перемещения грачил и уберечь ложки от Казимира.',
    image: '/images/memory_porridge.webp'
  },
  {
    id: 6,
    title: 'Набор зелий от Вальтасара',
    category: 'potions',
    price: 2200,
    discountPercent: 15,
    rating: 4.8,
    isAvailable: true,
    shortDescription: 'Три флакона: мегуны, ангина, синие ящеры',
    description:
      'Легендарные снадобья из крепости за старым лабиринтом. В наборе три флакона: для распознавания ложных мегунов, иммунитета от ангины ламантинов и предвидения планов синих ящеров.',
    image: '/images/balthazar_potions.webp',
    badge: 'Выгодно'
  },
  {
    id: 7,
    title: 'Подводный Гоша',
    category: 'companions',
    price: 3100,
    discountPercent: 0,
    rating: 5.0,
    isAvailable: true,
    shortDescription: 'Тактический спутник в аквариуме',
    description:
      'Незаменимый союзник для вылазок в старый подземный лабиринт. Надёжно отпугивает Многоликого Филиппа и разгоняет Жадность на лайки. Продаётся вместе с резервуаром.',
    image: '/images/underwater_gosha.webp',
    badge: 'Хит'
  },
  {
    id: 8,
    title: 'Маска с острова Лавового озера',
    category: 'artifacts',
    price: 4800,
    discountPercent: 0,
    rating: 4.9,
    isAvailable: true,
    shortDescription: 'Защита от кражи внешности',
    description:
      'Редкий защитный артефакт с острова в центре Лавового озера. Уберегает от потери лица и даёт решающую фору в схватке с Многоликим Филиппом.',
    image: '/images/lava_lake_mask.webp'
  }
];

// Подписи категорий (перенесены из КР №4, js/catalog.js)
export const categoryLabels = {
  accessories: 'Аксессуары',
  electronics: 'Электроника',
  food: 'Еда и деликатесы',
  potions: 'Зелья и снадобья',
  companions: 'Спутники и защита',
  artifacts: 'Артефакты и снаряжение'
};
