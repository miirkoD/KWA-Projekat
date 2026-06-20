import { Routes } from '@angular/router';
import { LoginComponent } from './components/login-component/login-component';
import { ProjektiComponent } from './components/projekti-component/projekti-component';
import { DetaljiProjektaComponent } from './components/detalji-projekta-component/detalji-projekta-component';
import { authGuard } from './guards/auth-guard';
import { ZadatakFormaComponent } from './components/zadatak-forma-component/zadatak-forma-component';

export const routes: Routes = [
    { path: '', redirectTo:'login', pathMatch:'full'},
    { path: 'login', component: LoginComponent },
    { path: 'projekti',component: ProjektiComponent},
    { path: 'projekti/:id', component: DetaljiProjektaComponent, canActivate: [authGuard] },
    { path: 'projekti/:id/zadaci/novi', component: ZadatakFormaComponent, canActivate: [authGuard] },
    { path: 'projekti/:id/zadaci/:zadatakId/izmeni', component: ZadatakFormaComponent, canActivate: [authGuard] },
    { path: '**', redirectTo: 'login' }
];
