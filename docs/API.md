# API

Базовый адрес сервера — `http://localhost:3000`. React обращается к нему через proxy Vite: `/api/books` превращается в `/books`.

## Сущность «Книга»

| Поле | Тип | Описание |
|---|---|---|
| `id` | `string` | UUID, назначает сервер |
| `title` | `string` | Название, непустая строка |
| `author` | `string` | Автор, непустая строка |

## `GET /books`

Возвращает все книги в порядке добавления. Статус — `200`.

```json
[
  {
    "id": "966d9948-b773-44aa-9e7b-aaca99e8812c",
    "title": "Мастер и Маргарита",
    "author": "Михаил Булгаков"
  }
]
```

Для пустой коллекции ответ — `[]`.

## `POST /books`

Создаёт книгу и возвращает её. Статус — `201`.

Запрос с заголовком `Content-Type: application/json`:

```json
{ "title": "Мастер и Маргарита", "author": "Михаил Булгаков" }
```

Ответ:

```json
{
  "id": "966d9948-b773-44aa-9e7b-aaca99e8812c",
  "title": "Мастер и Маргарита",
  "author": "Михаил Булгаков"
}
```

Пробелы по краям `title` и `author` отбрасываются. Остальные поля запроса, включая `id`, игнорируются.

### Ошибки

Если значение отсутствует, не является строкой, пустое или состоит из пробелов, сервер отвечает `400` и не меняет массив:

```json
{ "message": "Введите название книги", "error": "Bad Request", "statusCode": 400 }
```

| Причина | `message` |
|---|---|
| Неверный `title` | `Введите название книги` |
| Неверный `author` | `Введите автора книги` |
| Тело — некорректный JSON | Текст ошибки разбора JSON |

Поля проверяются по порядку, поэтому при двух неверных значениях возвращается сообщение о `title`.

## Примеры

Из терминала (bash):

```bash
curl http://localhost:3000/books
```

```bash
curl -i -X POST http://localhost:3000/books -H 'Content-Type: application/json' -d '{"title":"Солярис","author":"Станислав Лем"}'
```

Пустое значение из Console открытой страницы:

```js
const response = await fetch('/api/books', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ title: '   ', author: 'Автор' }),
});
console.log(response.status, await response.text());
console.log(await (await fetch('/api/books')).json());
```
