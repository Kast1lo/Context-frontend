import { Component, signal } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { LoginPage } from "./pages/register&auth/login-page/login-page";
import { RegisterPage } from "./pages/register&auth/register-page/register-page";
import { RouterOutlet } from '@angular/router';


@Component({
  selector: 'app-root',
  imports: [ RouterOutlet, ButtonModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('context');
}
