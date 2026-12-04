export class Task {
  #title;  
  #priority; 
  #isCompleted;
  #isDeleted = false; 

  constructor(title, priority, isCompleted = false) {
    this.#title = title;
    this.#priority = priority;
    this.#isCompleted = isCompleted;
  }

  get title() {
    this.#checkAlive();
    return this.#title;
  }
  set title(value) {
    this.#checkAlive();
    if (typeof value !== 'string' || value.trim() === '') {
      throw new Error('title должен быть непустой строкой');
    }
    this.#title = value;
  }

  get priority() {
    this.#checkAlive();
    return this.#priority;
  }
  set priority(value) {
    this.#checkAlive();
    if (typeof value !== 'number' || value < 0) {
      throw new Error('priority должен быть неотрицательным числом');
    }
    this.#priority = value;
  }

  get isCompleted() {
    this.#checkAlive();
    return this.#isCompleted;
  }
  set isCompleted(value) {
    this.#checkAlive();
    if (typeof value !== 'boolean') {
      throw new Error('isCompleted должен быть boolean');
    }
    this.#isCompleted = value;
  }

  #markUrgent() {
    this.#priority = 10;
  }

  makeUrgent() {
    this.#checkAlive();
    this.#markUrgent();
  }

  show() {
    this.#checkAlive();
    console.log('--- Task ---');
    console.log('title:', this.#title);
    console.log('priority:', this.#priority);
    console.log('isCompleted:', this.#isCompleted);
  }

  delete() {
    this.#isDeleted = true;
    console.log(`Задача "${this.#title}" удалена`);
  }

  copy() {
    this.#checkAlive();
    return this;
  }

  static clone(task) {
    return new Task(task.title, task.priority, task.isCompleted);
  }

  #checkAlive() {
    if (this.#isDeleted) {
      throw new Error('Экземпляр удалён, доступ невозможен');
    }
  }
}