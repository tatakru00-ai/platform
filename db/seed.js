// ============================================
// Seed database with initial data
// 2 admins, 4 curators, 120 students
// Run: npm run db:seed
// ============================================

const Database = require('better-sqlite3');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const db = new Database(process.env.DB_PATH || './db/platform.db');
db.pragma('foreign_keys = ON');

const insertUser = db.prepare(`
  INSERT OR IGNORE INTO users (email, password, role, first_name, last_name, telegram)
  VALUES (?, ?, ?, ?, ?, ?)
`);

const hash = (pwd) => bcrypt.hashSync(pwd, 10);

// ─── Admins (2) ───
const admins = [
  ['admin@studio.ru',  hash('admin123'), 'admin', 'Мария',     'Ларионова', '@maria.l'],
  ['admin2@studio.ru', hash('admin123'), 'admin', 'Александр', 'Петров',    '@alex.petrov'],
];

// ─── Curators (4) ───
const curatorsList = [
  ['anna.kzl@gmail.com', hash('curator123'), 'curator', 'Анна',    'Козлова',  '@anna.kzl'],
  ['d.morozov@mail.ru',  hash('curator123'), 'curator', 'Дмитрий', 'Морозов',  '@d.morozov'],
  ['elena.s@mail.ru',    hash('curator123'), 'curator', 'Елена',   'Смирнова', '@elena.s'],
  ['igor.v@mail.ru',     hash('curator123'), 'curator', 'Игорь',   'Волков',   '@igor.v'],
];

// ─── Students (120) ───
const firstNamesFemale = [
  'Екатерина','Рузана','Олеся','Алина','Мария','Полина','Дарья','Анастасия','Виктория','София',
  'Ксения','Валерия','Елизавета','Кристина','Ульяна','Диана','Арина','Ангелина','Вероника','Милана',
  'Маргарита','Александра','Татьяна','Наталья','Юлия','Ирина','Ольга','Светлана','Евгения','Алёна',
  'Карина','Регина','Яна','Лилия','Камила','Амина','Элина','Алиса','Варвара','Злата',
  'Ева','Таисия','Аделина','Марина','Надежда','Людмила','Галина','Инна','Оксана','Нина',
  'Вера','Любовь','Тамара','Жанна','Лариса','Римма','Зарина','Айгуль','Гульнара','Лейла',
  'Динара','Альбина','Эльвира','Роза','Венера','Земфира','Снежана','Виолетта','Стелла','Майя',
  'Эмилия','Агата','Мирослава','Василиса','Серафима','Пелагея','Есения','Милена','Николь','Стефания',
];
const firstNamesMale = [
  'Артём','Даниил','Никита','Антон','Максим','Иван','Дмитрий','Сергей','Андрей','Кирилл',
  'Владислав','Тимур','Роман','Егор','Матвей','Глеб','Марк','Лев','Фёдор','Илья',
  'Степан','Георгий','Платон','Захар','Ярослав','Тимофей','Арсений','Богдан','Руслан','Эмиль',
  'Олег','Виктор','Павел','Пётр','Борис','Вадим','Григорий','Денис','Леонид','Михаил',
];
const lastNamesFemale = [
  'Новикова','Рахматуллина','Васильева','Петрова','Иванова','Сорокина','Смирнова','Морозова','Волкова','Александрова',
  'Лебедева','Семёнова','Егорова','Павлова','Макарова','Захарова','Николаева','Соловьёва','Богданова','Воронцова',
  'Михайлова','Беляева','Тарасова','Белова','Комарова','Орлова','Киселёва','Медведева','Герасимова','Якушева',
  'Денисова','Горбунова','Кудрявцева','Быкова','Муравьёва','Романова','Давыдова','Калинина','Сергеева','Савельева',
  'Антонова','Тимофеева','Никифорова','Веселова','Филиппова','Абрамова','Баранова','Лазарева','Федосеева','Громова',
  'Кириллова','Фомина','Осипова','Наумова','Ефремова','Исаева','Коновалова','Ситникова','Самсонова','Крылова',
  'Одинцова','Сазонова','Якунина','Устинова','Блинова','Суханова','Рябова','Зуева','Панова','Дроздова',
  'Игнатова','Субботина','Шестакова','Овчинникова','Корнеева','Пантелеева','Мартынова','Шарова','Трофимова','Логинова',
];
const lastNamesMale = [
  'Козлов','Кузнецов','Фёдоров','Новиков','Волков','Александров','Лебедев','Семёнов','Егоров','Павлов',
  'Макаров','Захаров','Николаев','Соловьёв','Богданов','Воронцов','Михайлов','Беляев','Тарасов','Белов',
  'Комаров','Орлов','Киселёв','Медведев','Герасимов','Якушев','Денисов','Горбунов','Кудрявцев','Быков',
  'Муравьёв','Романов','Давыдов','Калинин','Сергеев','Савельев','Антонов','Тимофеев','Никифоров','Веселов',
];

function transliterate(str) {
  const map = {'а':'a','б':'b','в':'v','г':'g','д':'d','е':'e','ё':'e','ж':'zh','з':'z','и':'i','й':'y','к':'k','л':'l','м':'m','н':'n','о':'o','п':'p','р':'r','с':'s','т':'t','у':'u','ф':'f','х':'h','ц':'ts','ч':'ch','ш':'sh','щ':'sch','ы':'y','э':'e','ю':'yu','я':'ya','ъ':'','ь':''};
  return str.toLowerCase().split('').map(c => map[c] || c).join('');
}

console.log('Seeding admins...');
admins.forEach(u => insertUser.run(...u));

console.log('Seeding curators...');
curatorsList.forEach(u => insertUser.run(...u));

console.log('Seeding 120 students...');
for (let i = 0; i < 120; i++) {
  const isFemale = i < 80; // 80 female, 40 male
  const idx = isFemale ? i : i - 80;
  const first = isFemale ? firstNamesFemale[idx % firstNamesFemale.length] : firstNamesMale[idx % firstNamesMale.length];
  const last = isFemale ? lastNamesFemale[i % lastNamesFemale.length] : lastNamesMale[idx % lastNamesMale.length];
  const num = i + 1;
  const email = `student${num}@studio.ru`;
  const tgName = transliterate(first[0] + '.' + last.slice(0, 8));
  const tg = `@${tgName}${num}`;
  insertUser.run(email, hash('student123'), 'student', first, last, tg);
}

// ─── Modules ───
const insertModule = db.prepare(`
  INSERT OR IGNORE INTO modules (num, title, published, congrats)
  VALUES (?, ?, ?, ?)
`);

const modules = [
  [1, 'Введение в веб-дизайн', 1, 'Поздравляем с завершением первого модуля! Ты сделала первый шаг в мир дизайна.'],
  [2, 'Композиция и сетки',    1, 'Модуль «Композиция и сетки» пройден! Теперь ты знаешь, как строить макеты.'],
  [3, 'Типографика',           0, 'Типографика покорена! Ты разбираешься в шрифтах лучше, чем большинство.'],
  [4, 'Цвет и стилистика',     0, 'Модуль «Цвет и стилистика» завершён! Твои макеты теперь яркие и стильные.'],
  [5, 'Figma: от макета к прототипу', 0, 'Figma освоена! Ты умеешь делать прототипы.'],
  [6, 'Адаптивный дизайн',     0, 'Адаптивный дизайн — готово! Твои сайты выглядят круто на любом устройстве.'],
  [7, 'Портфолио и презентация', 0, 'Портфолио собрано! Ты готова показывать свои работы миру.'],
  [8, 'Финальный проект',      0, 'ФИНАЛЬНЫЙ ПРОЕКТ ЗАВЕРШЁН! Ты прошла весь курс!'],
];

console.log('Seeding modules...');
modules.forEach(m => insertModule.run(...m));

// ─── Lessons ───
const insertLesson = db.prepare(`
  INSERT OR IGNORE INTO lessons (module_id, title, type, sort_order)
  VALUES (?, ?, ?, ?)
`);
const getModuleId = db.prepare('SELECT id FROM modules WHERE num = ?');

const lessonsData = {
  1: [['Что такое веб-дизайн и зачем он нужен','video'],['Обзор инструментов: Figma, Tilda, Readymag','video'],['Основы UI/UX мышления','video'],['Практика: Анализ референсов','practice'],['Тест по модулю','quiz'],['Воркшоп: Разбор лучших сайтов','workshop'],['Чайный урок: История веб-дизайна','tea']],
  2: [['Модульные сетки в дизайне','video'],['Правила композиции','video'],['Визуальная иерархия','video'],['Отступы и воздух в макете','video'],['Практика: Сетка для лендинга','practice'],['Тест по модулю','quiz'],['Эфир: Q&A по композиции','stream'],['Чайный урок: Золотое сечение в дизайне','tea']],
  3: [['Введение в типографику','video'],['Шрифтовые пары','video'],['Размеры и масштаб текста','video'],['Иерархия в тексте','video'],['Практика: Выбор шрифтов','practice'],['Практика: Типографика лендинга','practice'],['Тест по модулю','quiz'],['Воркшоп: Живой разбор типографики','workshop']],
  4: [['Основы цветоведения','video'],['Цветовые палитры','video'],['Стиль и настроение','video'],['Контраст и акценты','video'],['Практика: Мудборд','practice'],['Практика: Стилистика проекта','practice'],['Эфир: Тренды цвета 2026','stream'],['Чайный урок: Психология цвета','tea']],
  5: [['Figma: интерфейс и навигация','video'],['Фреймы и автолейауты','video'],['Компоненты и варианты','video'],['Стили и переменные','video'],['Прототипирование','video'],['Практика: UI-кит','practice'],['Практика: Прототип лендинга','practice'],['Тест по модулю','quiz'],['Воркшоп: Прототип за 60 минут','workshop']],
  6: [['Адаптив: принципы и подходы','video'],['Mobile First','video'],['Брейкпоинты и сетки','video'],['Практика: Адаптив лендинга','practice'],['Тест по модулю','quiz']],
  7: [['Как собрать портфолио','video'],['Структура кейса','video'],['Презентация проекта заказчику','video'],['Практика: Кейс в портфолио','practice'],['Эфир: Портфолио-ревью','stream']],
  8: [['Бриф и ТЗ: работа с клиентом','video'],['Финальный проект: макет сайта','practice'],['Защита финального проекта','practice'],['Чайный урок: Жизнь после курса','tea']],
};

console.log('Seeding lessons...');
for (const [moduleNum, lessons] of Object.entries(lessonsData)) {
  const mod = getModuleId.get(parseInt(moduleNum));
  if (!mod) continue;
  lessons.forEach(([title, type], i) => insertLesson.run(mod.id, title, type, i + 1));
}

// ─── Summary ───
const c = {
  total:    db.prepare('SELECT COUNT(*) as c FROM users').get().c,
  admins:   db.prepare("SELECT COUNT(*) as c FROM users WHERE role='admin'").get().c,
  curators: db.prepare("SELECT COUNT(*) as c FROM users WHERE role='curator'").get().c,
  students: db.prepare("SELECT COUNT(*) as c FROM users WHERE role='student'").get().c,
  modules:  db.prepare('SELECT COUNT(*) as c FROM modules').get().c,
  lessons:  db.prepare('SELECT COUNT(*) as c FROM lessons').get().c,
};

console.log('');
console.log('✅ Seed complete:');
console.log(`   ${c.total} users:`);
console.log(`     ${c.admins} admins`);
console.log(`     ${c.curators} curators`);
console.log(`     ${c.students} students`);
console.log(`   ${c.modules} modules`);
console.log(`   ${c.lessons} lessons`);
console.log('');
console.log('Credentials:');
console.log('   Admin:   admin@studio.ru / admin123');
console.log('   Admin 2: admin2@studio.ru / admin123');
console.log('   Curator: anna.kzl@gmail.com / curator123');
console.log('   Student: student1@studio.ru ... student120@studio.ru / student123');

db.close();
