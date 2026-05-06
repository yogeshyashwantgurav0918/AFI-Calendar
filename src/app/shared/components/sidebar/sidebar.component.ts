import { CommonModule } from '@angular/common';
import { Component, HostListener, Input  } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-sidebar',
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css'
})
export class SidebarComponent {
  @Input() collapsed = false;
  @Input() mobileOpen = false;   // ✅ ADD THIS
 role :any;
  isOpen = true;
  isMobile = false;

  constructor(private auth: AuthService) {
    this.role = this.auth.getRole();
    this.checkScreen();
  }

  @HostListener('window:resize')
  checkScreen() {
    this.isMobile = window.innerWidth < 768;
    this.isOpen = !this.isMobile;
  }

  toggle() {
    this.isOpen = !this.isOpen;
  }
  closeMobile() {
  if (window.innerWidth <= 768) {
    this.mobileOpen = false;
  }
}
}
