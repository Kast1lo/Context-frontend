import { Component, OnInit } from '@angular/core';
import { FloatLabelModule } from "primeng/floatlabel"
import { InputTextModule } from 'primeng/inputtext';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { InputIconModule } from 'primeng/inputicon';
import { IconFieldModule } from 'primeng/iconfield';
import { PasswordModule } from 'primeng/password';
import { ButtonModule } from 'primeng/button';
import { FocusTrapModule } from 'primeng/focustrap';
import { BackLogoWrite } from "../../../common-ui/back-logo-write/back-logo-write";
import { Router, RouterLink } from "@angular/router";
import { AuthService } from '../../../services/auth-service';
import { LoginRequest } from '../../../models/login-request.model';
import { User } from '../../../models';

@Component({
  selector: 'app-login-page',
  standalone: true,
  imports: [ ReactiveFormsModule, FormsModule, FloatLabelModule, InputTextModule, InputIconModule, IconFieldModule, PasswordModule, ButtonModule, FocusTrapModule, BackLogoWrite, RouterLink],
  templateUrl: './login-page.html',
  styleUrl: './login-page.scss',
})
export class LoginPage implements OnInit{
    FormAuth!: FormGroup;
    email: string = '';
    password: string = '';
      isLoading = false;
  isLoggedIn = false;
  currentUser: User | null = null;
    
  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ){
    this.FormAuth = this.fb.group({
        email: ['', [
            Validators.required,
            Validators.email,
            Validators.minLength(5),
            Validators.maxLength(50),
            Validators.pattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)
        ]],
        password: ['', [
            Validators.required,
            Validators.minLength(8),
            Validators.maxLength(50),
            Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/)
        ]]
    });
}
ngOnInit() {
    this.checkLoginStatus();
  }

  checkLoginStatus() {
    this.currentUser = this.authService.getCurrentUser();
    this.isLoggedIn = !!this.currentUser;
  }
    // login-page.component.ts
onSubmit() {
  if (this.FormAuth.valid) {
    const credentials: LoginRequest = {
      email: this.FormAuth.get('email')?.value,
      password: this.FormAuth.get('password')?.value,
    };

    this.isLoading = true;

    this.authService.login(credentials).subscribe({
      next: (response) => {
        console.log('Ответ от бэкенда:', response);
        console.log('getCurrentUser() сразу после логина:', this.authService.getCurrentUser());
        console.log('localStorage currentUser:', localStorage.getItem('currentUser'));
        
        const user = this.authService.getCurrentUser();
        if (user?.id) {
          console.log('Редиректим на /profile/' + user.id);
          this.router.navigate(['/profile', user.id]);
        } else {
          console.log('НЕТ USER ID – НЕ РЕДИРЕКТИМ');
        }
      },
      error: (err) => {
        this.isLoading = false;
        alert(err.error.message || 'Ошибка входа');
      },
      complete: () => {
        this.isLoading = false;
      }
    });
  }
}
}
