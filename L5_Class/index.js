import { PersonalTask } from './PersonalTask.js';

const tasks = [
  new PersonalTask('Сходить в зал', 4, false, 'Миша'),
  new PersonalTask('Прочитать книгу', 2, true, 'Миша'),
];

tasks.forEach((task, i) => {
  console.log(`\n    Экземпляр ${i + 1}`);
  task.show();
});

console.log('\n    Проверка delete()');
tasks[0].show();
tasks[0].delete();
try {
  tasks[0].show();
} catch (e) {
  console.log('Ошибка:', e.message);
}

console.log('\n    Проверка copy()');
const copyRef = tasks[1].copy();
console.log('copy() === оригинал:', copyRef === tasks[1]); // true

console.log('\n    Проверка static clone()');
const cloned = PersonalTask.clone(tasks[1]);
console.log('clone() === оригинал:', cloned === tasks[1]); // false
cloned.show();

console.log('\n    Проверка makeUrgent()');
const fresh = new PersonalTask('Помыть посуду', 1, false, 'Миша');
fresh.show();
fresh.makeUrgent();
fresh.show();