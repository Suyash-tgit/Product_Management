import { Routes } from '@angular/router';
import { LoginPageComponent } from './pages/login-page/login-page.component';
import { LayoutComponent } from './layout/layout/layout.component';
import { authGuard } from './core/guards/auth.guard';
import { ProductListComponent } from './features/products/product-list/product-list.component';
import { CategoryListComponent } from './features/categories/category-list/category-list.component';
import { BulkUploadComponent } from './features/admin/bulk-upload/bulk-upload.component';
import { ReportGenComponent } from './features/admin/report-gen/report-gen.component';
import { RegisterPageComponent } from './pages/register-page/register-page.component';
// Create these components in the next steps

export const routes: Routes = [
  { path: 'login', component: LoginPageComponent },

  { path: 'register', component: RegisterPageComponent },
  
  // This is the main, protected part of your app
  {
    path: '',
    component: LayoutComponent, // The parent shell with header/sidebar
    canActivate: [authGuard],   // Protects all child routes
    children: [
      { path: 'products', component: ProductListComponent },
      { path: 'categories', component: CategoryListComponent },
      { path: 'admin/upload', component: BulkUploadComponent },
      { path: 'admin/reports', component: ReportGenComponent },
      // Add routes for product-form, category-form here
      
      // Default route after login
      { path: '', redirectTo: 'products', pathMatch: 'full' }
    ]
  },
  
  // Fallback route
  { path: '**', redirectTo: 'login' }
];