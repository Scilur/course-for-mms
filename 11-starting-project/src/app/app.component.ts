import { Component, DestroyRef, effect, inject, OnInit, signal } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';

import { interval, map, Observable } from 'rxjs';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html'
})
export class AppComponent implements OnInit {
  private destroyRef = inject(DestroyRef);

  clickCount = signal(0);
  clickCount$ = toObservable(this.clickCount);

  interval$ = interval(1000);
  intervalSignal = toSignal(this.interval$, { initialValue: 0 });

  customInterval$ = new Observable((subscriber) =>{
    let timeExecution = 0
    const intervalId = setInterval(() => {
      if (timeExecution >= 5) {
        clearInterval(intervalId);
        subscriber.complete();
      } else {
        subscriber.next({ message: 'Hello from custom interval!', timeExecution });
        timeExecution++;
      }
    }, 500);
  });

  constructor() {
    // effect(() => {
    //   console.log(`Click count: ${this.clickCount()}`);
    // });
  }

  ngOnInit(): void {
    // const subscription = interval(1000).pipe(
    //   map((val) => val * 2)
    // ).subscribe({
    //   next: (value) => console.log(value)
    // });

    // this.destroyRef.onDestroy(() => {
    //   subscription.unsubscribe();
    // });

    const subscription1 = this.customInterval$.subscribe({
      next: (value) => console.log(value),
      complete: () => console.log('Custom interval completed!!!')
    });


    const subscription = this.clickCount$.subscribe({
      next: (value) => console.log(`Click count: ${value}`)
    });


    this.destroyRef.onDestroy(() => {
      subscription.unsubscribe();
    });
  }

  onClick(): void {
    this.clickCount.update((count) => count + 1);
  }
}
