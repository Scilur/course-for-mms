import { Component, Input, input, output, signal } from '@angular/core';
import { Ticket } from '../ticket.model';

@Component({
  selector: 'app-ticket',
  standalone: true,
  imports: [],
  templateUrl: './ticket.component.html',
  styleUrl: './ticket.component.css'
})
export class TicketComponent {
  //@Input({})
  //ticket = input.required<Ticket>(/*{ alias: 'ticket', transform: (value: Ticket) => ({ ...value, title: value.title.toUpperCase() }) }*/);
  ticket = input.required<Ticket>();
  detailVisible = signal(false);
  close = output<number>();

  onToggleDetails() {
    //this.detailVisible.set(!this.detailVisible());
    this.detailVisible.update(visible => !visible);
  }

  onMarkAsClosed() {
    this.close.emit(this.ticket().id);
  }
}
