import { Directive, ElementRef, inject, input } from "@angular/core";

@Directive({
  selector: 'a[appSafeLink]',
  standalone: true,
  host: {
    '(click)': 'onConfirmLeavePage($event)',
  }
})
export class SafeLinkDirective {
  queryParam = input('my-app-ref', { alias: 'appSafeLink' });

  private hostRef = inject<ElementRef<HTMLAnchorElement>>(ElementRef);

  constructor() {
    console.log('SafeLinkDirective created');
  }

  onConfirmLeavePage(event: MouseEvent) {
    const sure = window.confirm('Are you sure you want to leave this page?');
    if (sure) {
      const address = (event.target as HTMLAnchorElement).href;
      (event.target as HTMLAnchorElement).href = address + "?ref=" + this.queryParam();
      return;
    }
    event.preventDefault();
  }
}
