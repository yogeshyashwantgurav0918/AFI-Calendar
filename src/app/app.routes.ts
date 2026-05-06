import { Routes } from '@angular/router';
import { LoginComponent } from './features/auth/login/login.component';
import { MainLayoutComponent } from './layouts/main-layout/main-layout.component';
import { roleGuard } from './core/guards/role.guard';
import { authGuard } from './core/guards/auth.guard';
export const routes: Routes = [

    { path: '', redirectTo: 'login', pathMatch: 'full' },

    { path: 'login', component: LoginComponent, canActivate: [authGuard] },
    {
        path: '',
        component: MainLayoutComponent,
        children: [
            {
                path: 'admin',
                loadChildren: () =>
                    import('./features/admin/admin.module').then(m => m.AdminModule),
                canActivate: [roleGuard],
                data: { roles: ['admin'] }
            },
            {
                path: 'user',
                loadChildren: () =>
                    import('./features/user/user.module').then(m => m.UserModule),
                canActivate: [roleGuard],
                data: { roles: ['user'] }
            },
            {
                path: 'supervisor',
                loadChildren: () =>
                    import('./features/supervisor/supervisor.module').then(m => m.SupervisorModule),
                canActivate: [roleGuard],
                data: { roles: ['supervisor'] }
            }
        ]
    }
];