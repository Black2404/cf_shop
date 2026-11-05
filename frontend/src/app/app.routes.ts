import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { Staff } from './pages/staff/staff';
import { Products } from './pages/products/products'
import { TablesPage } from './pages/tables/tables';
import { ProductDetail } from './pages/product-detail/product-detail'
import { CartPage } from './pages/cart/cart';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: Login },
  { path: 'staff', component: Staff },
  { path: 'product', component: Products },
  { path: 'tables', component: TablesPage },
  { path: 'product-detail/:id', component: ProductDetail},
  { path: 'cart', component: CartPage }
];