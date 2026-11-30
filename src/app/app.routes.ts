import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { ListCof } from './pages/list-cof/list-cof';
import { NotFound } from './pages/not-found/not-found';
import { Detailconference } from './pages/detailconference/detailconference';

export const routes: Routes = [
    {path:"home", component: Home},
    {path:"list-cof",component: ListCof},
    {path:"conference/:id",component: Detailconference},
    {path:"",redirectTo:"home",pathMatch:"full"},
    {path:"**",component:NotFound}
];
