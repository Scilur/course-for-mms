import { Component, ContentChild, ElementRef, HostBinding, HostListener, inject, input, ViewEncapsulation, contentChild } from '@angular/core';

@Component({
  selector: 'app-control',
  standalone: true,
  imports: [],
  templateUrl: './control.component.html',
  styleUrl: './control.component.css',
  encapsulation: ViewEncapsulation.None,
  host: {
    class: 'control',
    '(click)': 'onClick()'
  }
})
export class ControlComponent {
  //@HostBinding('class') className = 'control';
  // @HostListener('click') onClick() {
  //   console.log('Control clicked!');
  // }

  title = input.required<string>();
  private elHost = inject(ElementRef);

  //@ContentChild('input') private inputCtrl?: ElementRef<HTMLInputElement | HTMLTextAreaElement>;
  private inputCtrl = contentChild<ElementRef<HTMLInputElement | HTMLTextAreaElement>>('input');

  onClick() {
    console.log('Control clicked!');
    console.log('Element:', this.elHost);
    //console.log('Element:', this.inputCtrl);
    console.log('Element:', this.inputCtrl());
  }
}
