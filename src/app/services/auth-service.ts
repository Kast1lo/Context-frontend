import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import {
  User,
  LoginRequest,
  RegisterRequest,
  LoginResponse
} from '../models';
import { Router } from '@angular/router';



@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly API_URL = 'http://localhost:4100';

  constructor(
    private http: HttpClient,
    private router: Router 
  ){}

  register(userData: RegisterRequest): Observable<User>{
    return this.http.post<User>(`${this.API_URL}/auth/register`, userData);
  }

  login(credentials: LoginRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.API_URL}/auth/login`, credentials).pipe(
      tap(response => {
        localStorage.setItem('currentUser', JSON.stringify(response.user));
        if (response.token) {
          localStorage.setItem('token', response.token);
        }
        this.router.navigate(['/profile', response.user.id]);
      })
    );
  }
  getCurrentUser(): User | null{
    const user = localStorage.getItem('currentUser');
    return user ? JSON.parse(user) : null;
  }
}