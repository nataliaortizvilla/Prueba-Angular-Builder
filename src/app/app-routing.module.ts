import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { NotFoundComponent } from './pages/error-pages/not-found/not-found.component';

const routes: Routes = [
    {
        path: 'example',
        // canLoad: [ModuleGuard],
        loadChildren: () => import('./features/recargas/recargas.module').then(m => m.RecargasModule)
    },
    {
        path: '404',
        component: NotFoundComponent
    },
    {
        path: '',
        loadChildren: () => import('./features/recargas/recargas.module').then(m => m.RecargasModule)
    },
    {
        path: '**', redirectTo: '404', pathMatch: 'full'
        // loadChildren: () => import('./pages/pages.module').then(m => m.PagesModule)
        //canLoad: [ModuleGuard],
    }
]

@NgModule({
    imports: [RouterModule.forRoot(routes)],
    exports: [RouterModule]
})
export class AppRoutingModule { }


