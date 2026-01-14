import { Component } from '@angular/core';
import { Observable, switchMap } from 'rxjs';
import { Todo, TodoService } from '../../services/todo-service';
import { CounterStore } from '../../stores/counter.store';
import { NgIf, NgForOf, AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-todo-counter',
  imports: [NgIf, NgForOf, AsyncPipe], // import Angular directives/pipes used in template
  templateUrl: './todo-counter.html',
  styleUrls: ['./todo-counter.scss'],
})
export class TodoCounter {
  todo$!: Observable<Todo>; // Observable that emits the todo corresponding to the current counter

  constructor(
    private todoService: TodoService, // Service to fetch todos from API
    public counterStore: CounterStore // Reactive store managing the counter
  ) {}

  ngOnInit(): void {
    // Reactively fetch a todo whenever the counter changes
    // switchMap ensures only the latest counter triggers the API call
    this.todo$ = this.counterStore.counter$.pipe(
      switchMap(id => this.todoService.getTodoById(id))
    );
  }

  // Increment the counter in the store
  increment() {
    this.counterStore.increment();
  }

  // Decrement the counter in the store
  decrement() {
    this.counterStore.decrement();
  }
}
