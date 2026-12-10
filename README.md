# Конвертер валют с API

Сайт, который переводит одну валюту в другую по актуальному курсу. Курсы берутся из API.

Ссылка на сайт: [вставьте ссылку на GitHub Pages]

## Возможности
- Конвертация между валютами, результат меняется сразу при вводе суммы.
- Поиск валюты по коду или названию (например, `USD` или `euro`), рядом с каждой валютой флаг страны.
- Кнопка, которая меняет валюты местами.
- Показ курса, например `1 SGD = 0.7367 USD`.
- Сообщение об ошибке, если курсы не загрузились.
- Сайт удобно открывается на телефоне.

## Технологии
HTML, CSS и JavaScript. Библиотеки и сборка не нужны.

## API
Используется [ExchangeRate-API](https://www.exchangerate-api.com/docs/free), ключ не нужен.

Запрос: `https://open.er-api.com/v6/latest/USD`

Все курсы приходят относительно доллара (USD). Курс между двумя валютами считается так: `rates[to] / rates[from]`. Результат равен сумме, умноженной на курс.

```js
const response = await fetch(API_URL);
const data = await response.json();
rates = data.rates;
```

Флаги загружаются с сайта [flagcdn.com](https://flagcdn.com).

## Установка и запуск
1. Скачайте проект: кнопка **Code → Download ZIP** на GitHub, затем распакуйте архив. Или выполните в терминале:
   ```
   git clone https://github.com/ВАШ_ЛОГИН/currency-converter.git
   ```
2. Откройте файл `index.html` в браузере. Нужен интернет.

Если страница не работает при открытии файла, запустите локальный сервер командой `python -m http.server 8000` и откройте http://localhost:8000.

## Файлы проекта
- `index.html` — страница
- `styles.css` — оформление
- `app.js` — запрос к API, расчёт, поиск валют

## Размещение на GitHub Pages
Settings → Pages → Deploy from a branch → ветка `main`, папка `/ (root)` → Save. Через пару минут сайт откроется по адресу `https://ВАШ_ЛОГИН.github.io/currency-converter/`.

## Источники
- Курсы: [ExchangeRate-API](https://www.exchangerate-api.com)
- Флаги: [flagcdn.com](https://flagcdn.com)
- Шрифт: [Roboto, Google Fonts](https://fonts.google.com/specimen/Roboto)
- Дизайн: [шаблон Figma Community](https://www.figma.com/community/file/1215141639571590423/currency-converter), упрощённый

Автор: [имя фамилия], [группа], Ala-Too International University
