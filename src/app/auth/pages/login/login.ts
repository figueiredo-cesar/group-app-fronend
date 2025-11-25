import { Component, inject } from '@angular/core';
import {FormBuilder, FormControl, FormsModule, ReactiveFormsModule, Validators} from '@angular/forms';
import { AuthStore } from '../../services/auth-store';
import { Router } from '@angular/router';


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
        console.log('Login realizado!');
        this.router.navigate(['home'])
      },
      error: () => {
        console.log('Erro no login');
      }
    });
  }

}
