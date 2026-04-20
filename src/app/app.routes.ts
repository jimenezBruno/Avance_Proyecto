import { Routes } from '@angular/router';
import { LayoutComponent } from './layout/layout';
import { HomeComponent } from './pages/home/home';
import { LoginComponent } from './pages/login/login';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [

  // LOGIN
  { path: 'login', component: LoginComponent },

  // SISTEMA PROTEGIDO
  {
    path: '',
    component: LayoutComponent,
    canActivate: [authGuard],
    children: [
      { path: '', component: HomeComponent }
    ]
  },

  // REDIRECCIÓN
  { path: '**', redirectTo: 'login' }
];