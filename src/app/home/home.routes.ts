import { Routes } from '@angular/router';
import { Home } from './home';
import { Group } from './pages/group/group';
import { Groups } from './pages/groups/groups';

export const HOME_ROUTES: Routes = [
  {
    path: '',
    component: Home,
    children: [
      { path: '', redirectTo: 'groups', pathMatch: 'full' },
      { path: 'groups', component: Groups },
      { path: 'groups/:id', component: Group },
    ]
  }
];
