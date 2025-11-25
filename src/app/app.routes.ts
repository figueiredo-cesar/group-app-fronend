import { Routes } from '@angular/router';
import { Login } from './auth/pages/login/login';
import { HOME_ROUTES } from './home/home.routes';

export const routes: Routes = [
  { path: 'login', component: Login},
  {
    path: 'home',
    children: HOME_ROUTES
  },
  { path: '**', redirectTo: 'home' }
];
