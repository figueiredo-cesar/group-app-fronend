import { inject, Injectable } from '@angular/core';
import { SignInForm } from '../interfaces';
import { AuthApi } from './auth-api';

@Injectable({
  providedIn: 'root'
})
export class AuthStore {

  private authStore = inject(AuthApi)

  signin(form: SignInForm) {
    return this.authStore.login(form)
  }
}
