import { NgModule } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';
import { AppMainComponent } from 'src/app/app.main.component';
import { RecargaPrepagoPageComponent } from './pages/recarga-prepago-page/recarga-prepago-page.component';
import { PruebaComponent } from './pages/prueba/prueba.component';

const routes: Routes = [
    {
        path: '', component: AppMainComponent,
        children: [
            {
                path: '', component: RecargaPrepagoPageComponent// , canActivate: [RouteGuard]
            },
            {
                path: 'example', component: RecargaPrepagoPageComponent// , canActivate: [RouteGuard]
            },
            {
                path: 'prueba-builder', component: PruebaComponent// , canActivate: [RouteGuard]
            },
            {
                path: '**', redirectTo: '', pathMatch: 'full'
            }
        ]
    }
];

@NgModule({
    imports: [
        RouterModule.forChild(routes),
        ReactiveFormsModule
    ],
    exports: [RouterModule]
})
export class RecargasRoutingModule { }
