import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { User } from './pages/user/user';
import { Newuser } from './pages/newuser/newuser';
import { Updateuser } from './pages/updateuser/updateuser';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'home' },
  { path: 'home', component: Home },
  { path: 'user/:id', component: User },
  { path: 'newuser', component: Newuser },
  { path: 'updateuser/:id', component: Updateuser }
];