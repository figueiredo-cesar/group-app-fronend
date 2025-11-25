import { Routes } from '@angular/router';
import { Home } from './home';
import { Groups } from './pages/groups/groups';

export const HOME_ROUTES: Routes = [
  {
    path: '',
    component: Home,
    children: [
      { path: '', redirectTo: 'groups', pathMatch: 'full' },
      { path: 'groups', component: Groups },
    ]
  }
];
