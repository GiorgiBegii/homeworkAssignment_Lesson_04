import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

/**
 * CounterStore is an RxJS-based state management store
 * that holds and manages a simple counter value reactively.
 * Components can subscribe to `counter$` to get live updates.
 */
@Injectable({ providedIn: 'root' }) // available globally in the app
export class CounterStore {
  // BehaviorSubject holds the current counter value
  // Initial value is set to 1
  private counterSubject = new BehaviorSubject<number>(1);

  // Expose the counter as an observable for components
  // Components can subscribe or use the async pipe
  counter$ = this.counterSubject.asObservable();

  /**
   * Increment the counter by 1
   * Any subscriber to counter$ will get the updated value automatically
   */
  increment() {
    this.counterSubject.next(this.counterSubject.value + 1);
  }

  /**
   * Decrement the counter by 1
   * Ensures the counter never goes below 1
   */
  decrement() {
    const newValue = this.counterSubject.value - 1;
    this.counterSubject.next(newValue > 0 ? newValue : 1);
  }

  /**
   * Get the current counter value synchronously
   * Useful for logic where you need the current number immediately
   */
  get value() {
    return this.counterSubject.value;
  }
}
