import { Component } from '@angular/core';
import { FormArray, FormControl, FormGroup, ReactiveFormsModule, Validators, AbstractControl } from '@angular/forms';
import { first } from 'rxjs';


function equalValues(controlName1: string, controlName2: string) {
  return (control: AbstractControl) => {
    const value1 = control.get(controlName1)?.value;
    const value2 = control.get(controlName2)?.value;

    if (value1 !== value2) {
      return { valuesDoNotMatch: true };
    }
    return null;
}
}

@Component({
  selector: 'app-signup',
  standalone: true,
  templateUrl: './signup.component.html',
  styleUrl: './signup.component.css',
  imports: [ReactiveFormsModule]
})
export class SignupComponent {

  form = new FormGroup({
    email: new FormControl('', {
      validators: [Validators.required, Validators.email]
    }),

    passwords: new FormGroup({
      password: new FormControl('', { validators: [Validators.required, Validators.minLength(6)] }),
      confirmPassword: new FormControl('', { validators: [Validators.required, Validators.minLength(6)] }),
    }, { validators: [equalValues('password', 'confirmPassword')] }),

    fullName: new FormGroup({
       firstName: new FormControl('', { validators: [Validators.required] }),
       lastName: new FormControl('', { validators: [Validators.required] }),
    }),

    address: new FormGroup({
      street: new FormControl('', { validators: [Validators.required] }),
      number: new FormControl('', { validators: [Validators.required] }),
      postalCode: new FormControl('', { validators: [Validators.required] }),
      city: new FormControl('', { validators: [Validators.required] }),
    }),

    role: new FormControl<'student'|'teacher'|'employee'|'founder'|'other'>('student', {
      validators: [Validators.required]
    }),

    source: new FormArray([
      new FormControl(false),
      new FormControl(false),
      new FormControl(false),
    ]),

    agree: new FormControl(false, { validators: [Validators.requiredTrue] }),
  });

  onSubmit() {
    if (this.form.invalid) {
      console.log('Form is invalid!');
      return;
    }

    console.log(this.form);
  }

  noReset() {
    this.form.reset();
  }
}
