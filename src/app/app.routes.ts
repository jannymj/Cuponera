import { Routes } from '@angular/router';

export const routes: Routes = [
  { path:'cupones', loadComponent:()=>import('./pages/cupones/cupones.page').then(m=>m.CuponesPage) },
{ path:'detalle-cupon/:id', loadComponent:()=>import('./pages/detalle-cupon/detalle-cupon.page').then(m=>m.DetalleCuponPage) },
{ path:'', redirectTo:'cupones', pathMatch:'full' },

];
