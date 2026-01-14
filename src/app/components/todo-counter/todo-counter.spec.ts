import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TodoCounter } from './todo-counter';

describe('TodoCounter', () => {
  let component: TodoCounter;
  let fixture: ComponentFixture<TodoCounter>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TodoCounter]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TodoCounter);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
