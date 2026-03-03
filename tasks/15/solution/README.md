# Лаба 15 — SCSS Витрина магазина чая

## Вариант 2: Витрина магазина чая

**Тема:** категории, карточки товаров, форма подписки на рассылку новинок/скидок.

## Структура проекта

```
solution/
  index.html
  css/
    styles.css        ← скомпилированный CSS
  scss/
    styles.scss       ← главный сборочный файл
    _variables.scss   ← переменные
    _mixins.scss      ← миксины
    sections/
      _header.scss
      _mainscreen.scss
      _catalog.scss
      _cards.scss
      _subscribe.scss
      _footer.scss
```

## Секции (6)

1. **Header** — шапка: логотип + навигация + кнопка корзины
2. **Hero (mainscreen)** — главный экран с заголовком, CTA-кнопками и статистикой
3. **Catalog** — 5 категорий чая с бейджами
4. **Products** — 4 карточки товаров с ценами
5. **Subscribe** — форма подписки на рассылку
6. **Footer** — подвал с контактами и ссылками

## Компиляция

```bash
sass scss/styles.scss css/styles.css
# или в режиме watch:
sass --watch scss/styles.scss:css/styles.css
```

## Требования к SCSS

### Переменные (`_variables.scss`)
- Цвета: `$color-primary`, `$color-accent`, `$color-bg`, `$color-text`, `$color-text-muted`
- Отступы: `$gap-sm/md/lg/xl`
- Скругления: `$radius-sm/md`
- Контейнер: `$container-width: 1200px`
- Брейкпоинты: `$bp-md: 768px`, `$bp-lg: 1024px`

### Миксины (`_mixins.scss`)
- `container` — используется во всех секциях
- `btn($bg, $color)` — используется в header и product-card
- `card` — используется в catalog и product-card
- `flex-center` — используется в mainscreen и footer

### Брейкпоинты (2 штуки, применены в каждой секции)
- `$bp-md: 768px` — мобильная версия
- `$bp-lg: 1024px` — планшетная версия

### Состояния
- `:hover` — на кнопках, ссылках, карточках
- `.is-active` — на активном пункте навигации header

### Сетки
- CSS Grid — в hero, catalog, products, subscribe, footer
- Flexbox — в header, product-card footer, footer bottom

## Оценка 5 — усложнения

### @each (генерация классов из карты)
```scss
$tea-categories: (
  "green":  (#2d5a27, #e8f5e3),
  "black":  (#1a0a00, #f5e6d3),
  "herbal": (#6b8e23, #f0f5e0),
  "white":  (#8b7355, #f9f6f0),
  "oolong": (#c17f24, #fdf3e0),
);

@each $name, $colors in $tea-categories {
  .badge--#{$name} { ... }
}
```
Результат: `.badge--green`, `.badge--black`, `.badge--herbal`, `.badge--white`, `.badge--oolong`

### БЭМ-структура
Используется в секциях `.header`, `.catalog`, `.products`, `.product-card`, `.subscribe`, `.footer`:
- Элементы через `__` (`.header__logo`, `.catalog__item`, `.product-card__body`)
- Модификаторы через `--` (`.badge--green`, `.hero__btn-outline`)
