import { Component, inject } from '@angular/core';
import { FormBuilder, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthStore } from '../../services/auth-store';


@Component({
  selector: 'app-login',
  imports: [
    ReactiveFormsModule,
    FormsModule
  ],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {

  private formBuilder = inject(FormBuilder)
  private authStore = inject(AuthStore)
  private router = inject(Router)

  public form =  this.formBuilder.nonNullable.group({
    email: ['', Validators.required],
    password: ['', Validators.required]
  })

  async onSubmit() {
    if (this.form.invalid) return;

    this.authStore.signin(this.form.getRawValue()).subscribe({
      next: () => {
        this.router.navigate(['home'])
      },
      error: () => {
        console.log('Erro no login');
      }
    });
  }

}
