import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NotFoundComponent } from './error-pages/not-found/not-found.component';
import { PagesRoutingModule } from './pages-routing.module';


@NgModule({
  declarations: [
    NotFoundComponent
  ],
  imports: [
    CommonModule,
    PagesRoutingModule
  ],
  exports: [
    NotFoundComponent
  ]
})
export class PagesModule { }
