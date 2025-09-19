import { Routes, RouterModule } from '@angular/router';
import { NgModule } from '@angular/core';
import {NotFoundComponent } from './error-pages/not-found/not-found.component';

const routes: Routes = [
  {
    path: '', component: NotFoundComponent
  },
  {
    path: '**', redirectTo: '', pathMatch: 'full'
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: []
})
export class PagesRoutingModule {}
