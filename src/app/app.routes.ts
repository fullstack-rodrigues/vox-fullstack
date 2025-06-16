import { Routes } from '@angular/router';
import { CompaniesList } from './components/companies-list/companies-list';
import { Home } from './components/home/home';
import { CompanyForm } from './components/company-form/company-form';
import { Login } from './components/login/login';

export const routes: Routes = [
    {
        path: 'home',
        component: Home
    },
    {
        path: 'register',
        component: CompanyForm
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
