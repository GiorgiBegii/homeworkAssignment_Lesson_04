import { Component, OnInit, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TodoService, Todo } from '../../services/todo-service';
import { Observable, fromEvent } from 'rxjs';
import { map, switchMap } from 'rxjs/operators';
import { TodoCounter } from '../todo-counter/todo-counter';

@Component({
  selector: 'app-todo-component',
  standalone: true,
  imports: [CommonModule, TodoCounter], // Import standalone child and directives
  templateUrl: './todo-component.html',
  styleUrls: ['./todo-component.scss'],
})
export class TodoComponent implements OnInit {
  todos$!: Observable<Todo[]>;    // Observable stream of todos with even IDs
  randomTodo$!: Observable<Todo>; // Observable stream of a single random todo

  @ViewChild('fetchButton', { static: true }) fetchButton!: ElementRef<HTMLButtonElement>;
  // Reference to the "Fetch Random Todo" button in the template

  constructor(private todoService: TodoService) {}

  ngOnInit(): void {
    // Fetch all todos and filter only those with even IDs
    this.todos$ = this.todoService.getTodos().pipe(
      map(todos => todos.filter(todo => todo.id % 2 === 0))
    );

    // Listen for clicks on the button and fetch a random todo using HOO
    this.randomTodo$ = fromEvent(this.fetchButton.nativeElement, 'click').pipe(
      map(() => Math.floor(Math.random() * 200) + 1), // Generate random ID 1-200
      switchMap(id => this.todoService.getTodoById(id)) // Fetch the todo with that ID
    );
  }
}
