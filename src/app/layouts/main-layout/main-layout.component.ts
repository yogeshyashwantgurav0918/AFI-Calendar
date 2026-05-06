import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { HeaderComponent } from '../../shared/components/header/header.component';
import { SidebarComponent } from '../../shared/components/sidebar/sidebar.component';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-main-layout',
  imports: [ CommonModule,
    RouterModule,
    SidebarComponent,
    HeaderComponent, FormsModule],
  templateUrl: './main-layout.component.html',
  styleUrl: './main-layout.component.css'
})
export class MainLayoutComponent {
isCollapsed = false;
isMobileSidebarOpen = false;

// toggleSidebar() {
//   this.isCollapsed = !this.isCollapsed;
// }
toggleSidebar() {
  if (window.innerWidth <= 768) {
    this.isMobileSidebarOpen = !this.isMobileSidebarOpen;
  } else {
    this.isCollapsed = !this.isCollapsed;
  }
}

closeSidebar() {
  this.isMobileSidebarOpen = false;
}
}
