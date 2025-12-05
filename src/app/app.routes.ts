import { Routes } from '@angular/router';
import { Profile } from './profile/profile';
import { Home } from './home/home';
import { Contact } from './contact/contact';
import { Iletisim2 } from './iletisim2/iletisim2';

export const routes: Routes = [
  {
    path: 'profile',
    component: Profile
  },
  {
    path: 'workflows',
    component: Home
  },
  {
    path: 'pricing',
    component: Home
  },
  {
    path: 'process-tracking',
    component: Home
  },
  {
    path: 'about',
    component: Home
  },
  {
    path: 'contact',
    component: Contact
  },
  {
    path: 'iletisim2',
    component: Iletisim2
  },
  {
    path: 'product2',
    component: Home
  },
  {
    path: '',
    component: Home
  }
];
