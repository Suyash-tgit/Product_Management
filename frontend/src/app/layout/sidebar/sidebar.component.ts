import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <nav class="sidebar">
      <ul>
        <li>
          <a routerLink="/products" routerLinkActive="active">Products</a>
        </li>
        <li>
          <a routerLink="/categories" routerLinkActive="active">Categories</a>
        </li>
        <li>
          <a routerLink="/admin/upload" routerLinkActive="active">Bulk Upload</a>
        </li>
        <li>
          <a routerLink="/admin/reports" routerLinkActive="active">Download Report</a>
        </li>
      </ul>
    </nav>
  `,
  styleUrl: './sidebar.component.scss'
})
export class SidebarComponent {}