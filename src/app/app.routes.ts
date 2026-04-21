import { Routes } from '@angular/router';
import { Login } from './components/login/login';
import { Dashboard } from './components/dashboard/dashboard';
import { Clientes } from './components/clientes/clientes';
import { Cuentas } from './components/cuentas/cuentas';
import { Movimientos } from './components/movimientos/movimientos';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [

    {path: '', redirectTo: 'login', pathMatch: 'full'},
    {path: 'login', component: Login},
    {path: 'dashboard', component: Dashboard, canActivate: [authGuard]},
    {path: 'clientes', component: Clientes, canActivate: [authGuard]},
    {path: 'cuentas', component: Cuentas, canActivate: [authGuard]},
    {path: 'movimientos', component:Movimientos, canActivate: [authGuard]},
    {path: '**', redirectTo: 'login'}

];
