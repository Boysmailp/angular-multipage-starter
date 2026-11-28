import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Services } from './pages/services/services';
import { Contact } from './pages/contact/contact';

export const routes: Routes = [
  { path: '', component: Home, title: 'BrandName — Home' },
  { path: 'services', component: Services, title: 'BrandName — Services & About' },
  { path: 'contact', component: Contact, title: 'BrandName — Contact' },
  { path: '**', redirectTo: '' }
];