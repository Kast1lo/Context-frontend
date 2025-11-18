import { Routes } from '@angular/router';
import { LoginPage } from './pages/register&auth/login-page/login-page';
import { RegisterPage } from './pages/register&auth/register-page/register-page';
import { ProfilePage } from './pages/main-pages/profile-page/profile-page';
import { authGuard } from './guards/auth.guard';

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
    },
    {
        path: 'profile/:id',
        component: ProfilePage,
        canActivate: [authGuard]
    }
];
