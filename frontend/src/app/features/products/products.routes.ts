import { Routes } from '@angular/router';
import { ProductListComponent } from './product-list/product-list.component';

const routes: Routes = [
  { 
    path: '', // The /products path will now load our all-in-one component
    component: ProductListComponent 
  }
];

export default routes;