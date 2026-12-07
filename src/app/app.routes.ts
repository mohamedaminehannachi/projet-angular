import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { ConferenceList } from './pages/list-conf/list-conf';
import { NotFound } from './pages/not-found/not-found';
import { DetailConference } from './pages/detail-conference/detail-conference';
import { Organizers } from './pages/organizers/organizers';

export const routes: Routes = [
  { path: 'home', component: Home },
  { path: 'list', component: ConferenceList },
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  {path:"conference/:id",component:DetailConference},
  {path:"organizers",component:Organizers},
  { path: '**', component: NotFound },
];
