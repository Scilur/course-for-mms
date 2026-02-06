import { Component, ElementRef, output, viewChild, ViewChild } from '@angular/core';
import { ButtonComponent } from "../../../shared/button/button.component";
import { ControlComponent } from "../../../shared/control/control.component";
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-new-ticket',
  standalone: true,
  imports: [ButtonComponent, ControlComponent, FormsModule],
  templateUrl: './new-ticket.component.html',
  styleUrl: './new-ticket.component.css'
})
export class NewTicketComponent {

  add = output<{ title: string; request: string }>();

  enteredTitle = '';
  enteredRequest = '';

  //@ViewChild('frm') frm?: ElementRef<HTMLFormElement>;
  private frm = viewChild<ElementRef<HTMLFormElement>>('frm');

  onSubmit() {
    console.log('Submitted title:', this.enteredTitle);
    console.log('Submitted request:', this.enteredRequest);
    //this.frm?.nativeElement.reset();

    this.add.emit({ title: this.enteredTitle, request: this.enteredRequest });

    //this.frm()?.nativeElement.reset();
    this.enteredTitle = '';
    this.enteredRequest = '';
  }
}
