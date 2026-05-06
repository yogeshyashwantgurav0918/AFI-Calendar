import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  Validators,
  ReactiveFormsModule,
  FormGroup
} from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService, Role } from '../../../core/services/auth.service';


@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {

  loginForm!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private auth: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loginForm = this.fb.nonNullable.group({
      userId: ['', Validators.required],
      password: ['', Validators.required],
      role: ['admin' as Role, Validators.required]
    });
  }

  onLogin() {
    if (this.loginForm.invalid) return;

    const { userId, password, role } = this.loginForm.getRawValue();

    const isValid =
      (role === 'admin' && userId === 'admin') ||
      (role === 'user' && userId === 'user') ||
      (role === 'supervisor' && userId === 'supervisor');

    if (isValid && password === '123') {
      this.auth.login(role);
      this.router.navigate([`/${role}`]);
    } else {
      alert('Invalid Credentials');
    }
  }
}