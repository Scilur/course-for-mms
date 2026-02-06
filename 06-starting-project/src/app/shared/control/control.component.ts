import { Component, ContentChild, ElementRef, HostBinding, HostListener, inject, input, ViewEncapsulation, contentChild, AfterViewInit, AfterContentInit } from '@angular/core';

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
export class ControlComponent implements AfterViewInit, AfterContentInit {
  //@HostBinding('class') className = 'control';
  // @HostListener('click') onClick() {
  //   console.log('Control clicked!');
  // }

  title = input.required<string>();
  private elHost = inject(ElementRef);

  //@ContentChild('input') private inputCtrl?: ElementRef<HTMLInputElement | HTMLTextAreaElement>;
  private inputCtrl = contentChild<ElementRef<HTMLInputElement | HTMLTextAreaElement>>('input');


  ngAfterViewInit(): void {
    console.log('AFTER VIEW INIT');
    console.log('Element:', this.elHost);
  }

  ngAfterContentInit(): void {
    console.log('AFTER CONTENT INIT');
    console.log('Element:', this.elHost);
  }



  onClick() {
    console.log('Control clicked!');
    console.log('Element:', this.elHost);
    //console.log('Element:', this.inputCtrl);
    console.log('Element:', this.inputCtrl());
  }
}
