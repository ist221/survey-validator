const SurveyValidator = require('../src/surveyValidator');
const v = new SurveyValidator();

describe('validateTitle', () => {
  test('позитивний: валідна назва', () => { expect(v.validateTitle('Опитування про задоволеність')).toBe(true); });
  test('негативний: порожній рядок', () => { expect(v.validateTitle('')).toBe(false); });
  test('негативний: null', () => { expect(v.validateTitle(null)).toBe(false); });
  test('негативний: менше 3 символів', () => { expect(v.validateTitle('АБ')).toBe(false); });
  test('негативний: більше 200 символів', () => { expect(v.validateTitle('А'.repeat(201))).toBe(false); });
});

describe('validateQuestionCount', () => {
  test('позитивний: 5 питань', () => { expect(v.validateQuestionCount([1,2,3,4,5])).toBe(true); });
  test('негативний: 0 питань', () => { expect(v.validateQuestionCount([])).toBe(false); });
  test('негативний: більше 50 питань', () => { expect(v.validateQuestionCount(new Array(51).fill('q'))).toBe(false); });
  test('негативний: не масив', () => { expect(v.validateQuestionCount('питання')).toBe(false); });
});

describe('validateOptions', () => {
  test('позитивний: 3 варіанти', () => { expect(v.validateOptions(['Так', 'Ні', 'Не знаю'])).toBe(true); });
  test('негативний: 1 варіант', () => { expect(v.validateOptions(['Так'])).toBe(false); });
  test('негативний: 11 варіантів', () => { expect(v.validateOptions(new Array(11).fill('варіант'))).toBe(false); });
  test('негативний: порожній варіант', () => { expect(v.validateOptions(['Так', ''])).toBe(false); });
});

describe('validateDates', () => {
  test('позитивний: кінець після початку', () => { expect(v.validateDates('2025-05-01', '2025-05-31')).toBe(true); });
  test('негативний: кінець раніше початку', () => { expect(v.validateDates('2025-05-31', '2025-05-01')).toBe(false); });
  test('негативний: некоректна дата', () => { expect(v.validateDates('не-дата', '2025-05-01')).toBe(false); });
});

describe('validateEmail', () => {
  test('позитивний: коректний email', () => { expect(v.validateEmail('user@company.com')).toBe(true); });
  test('негативний: без @', () => { expect(v.validateEmail('usercompany.com')).toBe(false); });
  test('негативний: порожній рядок', () => { expect(v.validateEmail('')).toBe(false); });
});

describe('calculateResponseRate', () => {
  test('позитивний: 3 з 10 → 30%', () => { expect(v.calculateResponseRate(3, 10)).toBe(30); });
  test('позитивний: всі відповіли → 100%', () => { expect(v.calculateResponseRate(50, 50)).toBe(100); });
  test('негативний: total = 0', () => { expect(v.calculateResponseRate(0, 0)).toBeNull(); });
  test('негативний: responded > total', () => { expect(v.calculateResponseRate(11, 10)).toBeNull(); });
});
