import { Component, signal } from '@angular/core';
import { TodoComponent } from './components/todo-component/todo-component';

@Component({
  selector: 'app-root',
  imports: [TodoComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('homeworkAssignment_Lesson_04');
}
