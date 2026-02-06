import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
  imports: [FormsModule]
})
export class LoginComponent {

  onSubmit(formData: NgForm) {
    if (formData.form.valid) {
      var email = formData.form.value.email;
      var password = formData.form.value.password;
    }
  }
}
