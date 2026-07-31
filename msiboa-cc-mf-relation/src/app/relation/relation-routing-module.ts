import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CreateConventionComponent } from './create-convention/create-convention';

const routes: Routes = [
  {
    path: '',
    component: CreateConventionComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class RelationRoutingModule { }
