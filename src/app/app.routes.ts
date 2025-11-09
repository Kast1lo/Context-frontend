import { Routes } from '@angular/router';
import { LoginPage } from './pages/register&auth/login-page/login-page';
import { RegisterPage } from './pages/register&auth/register-page/register-page';

export const routes: Routes = [
    {
        path:'',
        redirectTo:'/login',
        pathMatch: 'full'
    },
    {
        path: 'login',
        component: LoginPage
    },
    {
        path: 'register',
        component: RegisterPage
    }
];
