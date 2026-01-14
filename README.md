# homeworkAssignment_Lesson_04 / [Live](https://homework-assignment-lesson-04.vercel.app/)

## Features:

● Implement a component that fetches these todos (https://jsonplaceholder.typicode.com/todos) and renders 
their ids and titles to a template. Add RxJS based filtering for the todos with een ids

● Add a button that fetches a todo with a random ID ( e.g. https://jsonplaceholder.typicode.com/todos/1). Use 
fromEvent for event listening and appropriate HOO for further data handling.

● Implement a counter using RxJS-based store. The component should render the TODO 
(https://jsonplaceholder.typicode.com/todos) with the id equal to current value and contain increment and 
decrement buttons

**Folder Structure:**

src/app/  
├─ [components/](https://github.com/GiorgiBegii/homeworkAssignment_Lesson_04/tree/main/src/app/components)  
│  ├─ [todo-component/](https://github.com/GiorgiBegii/homeworkAssignment_Lesson_04/tree/main/src/app/components/todo-component)  
│  │  ├─ todo-component.html  
│  │  ├─ todo-component.scss  
│  │  ├─ todo-component.ts  
│  ├─ [todo-counter/](https://github.com/GiorgiBegii/homeworkAssignment_Lesson_04/tree/main/src/app/components/todo-counter)  
│  │  ├─ todo-counter.html  
│  │  ├─ todo-counter.scss  
│  │  ├─ todo-counter.ts  
├─ [services/](https://github.com/GiorgiBegii/homeworkAssignment_Lesson_04/tree/main/src/app/services)  
│  ├─ todo-service.ts  
├─ [stores/](https://github.com/GiorgiBegii/homeworkAssignment_Lesson_04/tree/main/src/app/stores)  
│  ├─ counter.store.ts  
