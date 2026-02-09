import { Component } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { of } from 'rxjs/internal/observable/of';


function mustContainQustionMark(control: AbstractControl) {
  if (!control.value.includes('?')) {
    return { mustContainQustionMark: true };
  }
  return null;
}

function emailIsUnique(control: AbstractControl) {
  if (control.value !== 'com@com.com') {
    return of(null);
  }
  return of({ emailIsNotUnique: true });
}

@Component({
  selector: 'app-login',
  standalone: true,
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
  imports: [ReactiveFormsModule],
})
export class LoginComponent {
  form = new FormGroup({
    email: new FormControl('', {
      validators: [Validators.required, Validators.email],
      asyncValidators: [emailIsUnique]
    }),
    password: new FormControl('', {
      validators: [Validators.required, Validators.minLength(6), mustContainQustionMark]
    }),
  });

  onSubmit() {
    console.log(this.form);
    const enteredEmail = this.form.value.email;
    const enteredPassword = this.form.value.password;
    console.log(enteredEmail, enteredPassword);
  }

  get isEmailInvalid() {
    return this.form.controls.email.touched
      && this.form.controls.email.dirty
      && this.form.controls.email.invalid;
  }

  get isPasswordInvalid() {
    return this.form.controls.password.touched
      && this.form.controls.password.dirty
      && this.form.controls.password.invalid;
  }
}
