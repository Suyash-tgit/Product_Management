import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from '../header/header.component'; // (Create this)
import { SidebarComponent } from '../sidebar/sidebar.component'; // (Create this)

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, SidebarComponent], // Import components
  template: `
    <app-header />
    <div class="main-container">
      <app-sidebar />
      <main class="content-area">
        <router-outlet />
      </main>
    </div>
  `,
  styleUrl: './layout.component.scss'
})
export class LayoutComponent {}