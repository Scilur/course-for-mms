import { afterNextRender, Component, DestroyRef, inject, viewChild } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { debounceTime } from 'rxjs';

@Component({
  selector: 'app-login',
  standalone: true,
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
  imports: [FormsModule]
})
export class LoginComponent {
  private form = viewChild.required<NgForm>('form');
  private destroyRef = inject(DestroyRef);

  constructor() {
    afterNextRender(() => {
      const savedForm = window.localStorage.getItem('saved-login-form');

      if (savedForm) {
        const loadedFormData = JSON.parse(savedForm);
        //this.form().setValue(loadedFormData);
        setTimeout(() => {
          this.form().controls['email'].setValue(loadedFormData.email);
        }, 1);
      }

      const subscription = this.form().valueChanges
        ?.pipe(debounceTime(500))
        .subscribe({
          next: (value) => {
            console.log(value);
            window.localStorage.setItem(
              'saved-login-form',
              JSON.stringify({ email: value.email }));
          }
      });

      this.destroyRef.onDestroy(() => subscription?.unsubscribe());
    });
  }

  onSubmit(formData: NgForm) {
    if (formData.form.invalid) {
      return;
    }

    var email = formData.form.value.email;
    var password = formData.form.value.password;

    formData.form.reset();
  }
}
