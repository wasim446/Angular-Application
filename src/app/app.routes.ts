import { RouterModule, Routes } from '@angular/router';
import { App } from './app';
import { Registration } from './registration/registration';
import { Home } from './home/home';
import { NgModule } from '@angular/core';
import { UserList } from './user-list/user-list';

export const routes: Routes = [
  { path: '', component: Home },       // default page
  { path: 'register', component: Registration }, // registration page
  { path: 'users', component: UserList },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}

