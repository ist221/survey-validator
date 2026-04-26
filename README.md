# Survey Validator

Модуль валідації даних для системи «Онлайн-опитувальник».

**Студент:** Ковальчук Марина Миколаївна, ІСТ-22-1, ЖДТУ  
**Предмет:** Якість та тестування ПЗ (ЯТПЗ)  
**Варіант:** 4

## Запуск тестів
```bash
npm install
npm test
```

## CI/CD
GitHub Actions pipeline запускається при push до `main`:
- Build → ESLint → Unit Tests (Jest, 23 тести)
