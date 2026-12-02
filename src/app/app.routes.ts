import { Routes } from '@angular/router';
import { ProductsGrid } from './products/products-grid/products-grid';
import { NotFound } from './not-found/not-found';

export const routes: Routes = [
  { path: '', redirectTo: 'products', pathMatch: 'full' },
  { path: 'products', component: ProductsGrid },
  {
    path: 'cart',
    loadComponent: () => import('./cart/cart-page/cart-page').then((m) => m.CartPage),
  },
  {
    path: 'products/:id',
    loadComponent: () => import('./products/product-page/product-page').then((m) => m.ProductPage),
  },
  { path: '**', component: NotFound },
];
