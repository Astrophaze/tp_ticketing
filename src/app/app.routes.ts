import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        loadComponent: () => import('./components/pages/homepage/homepage').then(m => m.Homepage)
    },
    {
        path: 'contact',
        loadComponent: () => import('./components/pages/contact/contact').then(m => m.Contact)
    },
    {
        path: 'demandes',
        loadComponent: () => import('./components/pages/demandes/demandes').then(m => m.Demandes)
    }
];
