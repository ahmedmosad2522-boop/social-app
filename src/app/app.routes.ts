import { NotificationsComponent } from './features/notifications/notifications.component';
import { RegisterComponent } from './features/register/register.component';
import { Routes } from '@angular/router';
import { AuthLayoutComponent } from './layouts/auth-layout/auth-layout.component';
import { MainLayoutComponent } from './layouts/main-layout/main-layout.component';
import { LoginComponent } from './features/login/login.component';
import { ForgetPasswordComponent } from './features/forget-password/forget-password.component';
import { ProfileComponent } from './features/profile/profile.component';
import { TimelineComponent } from './features/timeline/timeline.component';
import { ChangePasswordComponent } from './features/change-password/change-password.component';
import { NotfoundComponent } from './features/notfound/notfound.component';
import { authGuard } from './core/auth/guard/auth-guard';
import { guestGuard } from './core/auth/guard/guest-guard';
import { DetailsComponent } from './features/details/details.component';

export const routes: Routes = [

    {path: '', redirectTo: 'login', pathMatch: 'full'},
    
    {path: '', component: AuthLayoutComponent, canActivate:[guestGuard], children: [
        {path: 'login', component: LoginComponent},
        {path: 'register', component: RegisterComponent},
        {path: 'forget', component: ForgetPasswordComponent},
    ] },

    {path: '', component: MainLayoutComponent, canActivate:[authGuard], children: [
        {path: 'profile', component: ProfileComponent},
        {path: 'timeline', component: TimelineComponent },
        {path: 'notification', component: NotificationsComponent},
        {path: 'change-password', component: ChangePasswordComponent},
        {path: 'details/:id', component: DetailsComponent},
    ]},

    {path: 'notfound', component: NotfoundComponent},
    {path: '**', redirectTo: 'notfound', pathMatch: 'full'},
];
