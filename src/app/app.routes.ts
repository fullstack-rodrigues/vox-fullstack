import { Routes } from '@angular/router';
import { CompaniesList } from './components/companies-list/companies-list';
import { Home } from './components/home/home';
import { CompanyForm } from './components/company-form/company-form';
import { Login } from './components/login/login';
import { isAuthenticated } from '../guard/auth.guard';

export const routes: Routes = [
    {
        path: 'home',
        component: Home,
        canActivate: [isAuthenticated]
    },
    {
        path: 'register',
        component: CompanyForm,
        canActivate: [isAuthenticated]
    },
    {
        path: '',
        component: Login
    },
    {
        path: '**',
        redirectTo: '',
        pathMatch: 'full'
    }
];
