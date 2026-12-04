import { Task } from './Task.js';

export class PersonalTask extends Task {
  #owner; 

  constructor(title, priority, isCompleted, owner) {
    super(title, priority, isCompleted);
    this.owner = owner; 
  }

  get owner() {
    return this.#owner;
  }
  set owner(value) {
    if (typeof value !== 'string' || value.trim() === '') {
      throw new Error('owner должен быть непустой строкой');
    }
    this.#owner = value;
  }

  show() {
    super.show();
    console.log('owner:', this.#owner);
    console.log('\n');
  }

  static clone(task) {
    return new PersonalTask(
      task.title,
      task.priority,
      task.isCompleted,
      task.owner
    );
  }
}