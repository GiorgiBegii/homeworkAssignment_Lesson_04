import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

// Define the structure of a Todo item returned by the API
export interface Todo {
  userId: number;   // ID of the user who owns the todo
  id: number;       // Unique ID of the todo
  title: string;    // Title or description of the todo
  completed: boolean; // Whether the todo is completed or not
}

@Injectable({
  providedIn: 'root', // This service is available application-wide
})
export class TodoService {

  // Base URL for JSONPlaceholder Todos API
  private apiUrl = 'https://jsonplaceholder.typicode.com/todos';

  // Inject Angular's HttpClient to make HTTP requests
  constructor(private http: HttpClient) {}

  /**
   * Fetch all todos from the API
   * returns Observable of an array of Todo items
   */
  getTodos(): Observable<Todo[]> {
    return this.http.get<Todo[]>(this.apiUrl);
  }

  /**
   * Fetch a single todo by its ID
   * param id - ID of the todo to fetch
   * returns Observable of a single Todo
   */
  getTodoById(id: number): Observable<Todo> {
    return this.http.get<Todo>(`${this.apiUrl}/${id}`);
  }
}

