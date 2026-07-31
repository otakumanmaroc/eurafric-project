import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: 'relation',
    loadChildren: () => import('./relation/relation-module').then(m => m.RelationModule)
  },
  // Redirect the base URL directly to your wizard for testing purposes
  {
    path: '',
    redirectTo: '/relation',
    pathMatch: 'full'
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
