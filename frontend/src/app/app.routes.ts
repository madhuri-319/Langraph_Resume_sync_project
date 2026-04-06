import { Routes } from '@angular/router';
import { DashboardComponent } from './dashboard/dashboard.component';
import { UploadComponent } from './upload/upload.component';
import { SearchComponent } from './search/search.component';
import { EmailComponent } from './email/email.component';
import { UpdateProfileComponent } from './update-profile/update-profile.component';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'upload', component: UploadComponent },
  { path: 'search', component: SearchComponent},
  { path: 'email', component: EmailComponent},
  { path: 'profile', component: UpdateProfileComponent}
];