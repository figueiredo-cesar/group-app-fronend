import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment.development';
import { AuthResponse, SignInForm } from '../interfaces';
import { firstValueFrom, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthApi {
  private http = inject(HttpClient)
  private baseUrl = `${environment.apiUrl}/auth`

  async signIn(credentials: SignInForm): Promise<AuthResponse> {
    return await firstValueFrom(
      this.http.post<AuthResponse>(this.baseUrl + '/login', credentials)
    );
  }

  login(credentials: { email: string; password: string }) {
    return this.http.post<{ token: string }>(`${this.baseUrl}/login`, credentials)
      .pipe(
        tap((res) => {
          localStorage.setItem('k', JSON.stringify(res));
        })
      );
  }

  getToken(): string | null {
    return localStorage.getItem('k');
  }

  logout() {
    localStorage.removeItem('k');
  }
}
