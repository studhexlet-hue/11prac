const express = require('express');
const app = express();
const port = 3000;

// Middleware для парсинга JSON и данных форм
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ---------- Задание 1 ----------
// GET / → "Hello, Express!"
app.get('/', (req, res) => {
  res.send('Hello, Express!');
});

// ---------- Задание 2 ----------
// GET /user/:id → { "id": "..." }
app.get('/user/:id', (req, res) => {
  res.json({ id: req.params.id });
});

// ---------- Задание 3 ----------
// GET /book/:author/:title → { "author": "...", "title": "..." }
app.get('/book/:author/:title', (req, res) => {
  res.json({ author: req.params.author, title: req.params.title });
});

// ---------- Задание 4 ----------
// GET /search?q=...&limit=... → { "query": "...", "limit": "..." }
app.get('/search', (req, res) => {
  const query = req.query.q || '';
  const limit = req.query.limit || '';
  res.json({ query, limit });
});

// ---------- Задание 5 ----------
// POST /echo → возвращает тело запроса (JSON)
app.post('/echo', (req, res) => {
  res.json(req.body);
});

// ---------- Задание 6 ----------
// POST /form → возвращает данные из формы (urlencoded)
app.post('/form', (req, res) => {
  res.json(req.body);
});

// ---------- Задание 7 ----------
// GET /data → { "method": "GET" }
// POST /data → { "method": "POST", "body": ... }
app.route('/data')
  .get((req, res) => {
    res.json({ method: 'GET' });
  })
  .post((req, res) => {
    res.json({ method: 'POST', body: req.body });
  });

// ---------- Задание 8 ----------
// GET /check/:number → { "result": "even" } или { "result": "odd" }
app.get('/check/:number', (req, res) => {
  const num = parseInt(req.params.number, 10);
  if (isNaN(num)) {
    return res.json({ result: 'NaN' }); // на случай некорректного ввода
  }
  const result = num % 2 === 0 ? 'even' : 'odd';
  res.json({ result });
});

// ---------- Задание 9 ----------
// POST /analyze → принимает { text, numbers } и возвращает length, sum, average
app.post('/analyze', (req, res) => {
  const { text, numbers } = req.body;
  const textStr = typeof text === 'string' ? text : '';
  const length = textStr.length;

  let sum = 0;
  let avg = 0;
  if (Array.isArray(numbers)) {
    sum = numbers.reduce((acc, num) => acc + (Number(num) || 0), 0);
    avg = numbers.length > 0 ? sum / numbers.length : 0;
  }

  res.json({ length, sum, average: avg });
});

// ---------- Задание 10 ----------
// GET /calc/:operation/:a/:b → выполняет арифметическую операцию
app.get('/calc/:operation/:a/:b', (req, res) => {
  const { operation, a, b } = req.params;
  const numA = parseFloat(a);
  const numB = parseFloat(b);

  // Проверка, что оба параметра — числа
  if (isNaN(numA) || isNaN(numB)) {
    return res.json({ error: 'Invalid numbers' });
  }

  let result;
  switch (operation) {
    case 'add':
      result = numA + numB;
      break;
    case 'sub':
      result = numA - numB;
      break;
    case 'mul':
      result = numA * numB;
      break;
    case 'div':
      if (numB === 0) {
        return res.json({ error: 'Division by zero' });
      }
      result = numA / numB;
      break;
    default:
      return res.json({ error: 'Unknown operation' });
  }

  res.json({ result });
});

// Запуск сервера
app.listen(port, () => {
  console.log(`Сервер запущен на http://localhost:${port}`);
});
