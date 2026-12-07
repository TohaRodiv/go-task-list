# TODO Frontend (React + Go API)

Интерфейс для REST API из `../backend`: список задач, поиск, сортировка, создание и обновление. В шапке отображаются задержка ответов Go и статус health-check.

## Запуск в разработке

Терминал 1 — API на `:8080`:

```bash
cd ../backend
go run ./cmd/api
```

Терминал 2 — Vite на `:5173` (прокси `/api` → `http://localhost:8080`):

```bash
npm install
npm run dev
```

Откройте [http://localhost:5173](http://localhost:5173).

CORS на бэкенде по умолчанию разрешает origin `http://localhost:5173`. Другой origin:

```bash
CORS_ORIGIN=http://localhost:3000 go run ./cmd/api
```

## Production-сборка

```bash
npm run build
npm run preview
```

Если фронт и API на разных хостах, задайте базовый URL API при сборке:

```bash
VITE_API_URL=http://localhost:8080 npm run build
```

Убедитесь, что `CORS_ORIGIN` на Go совпадает с origin фронтенда.

## Скрипты

| Команда        | Описание              |
| -------------- | --------------------- |
| `npm run dev`  | dev-сервер с HMR      |
| `npm run build`| проверка TS + сборка  |
| `npm run preview` | раздача `dist/`   |