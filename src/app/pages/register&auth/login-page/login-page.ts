import { Component } from '@angular/core';
import { FloatLabelModule } from "primeng/floatlabel"
import { InputTextModule } from 'primeng/inputtext';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { InputIconModule } from 'primeng/inputicon';
import { IconFieldModule } from 'primeng/iconfield';
import { PasswordModule } from 'primeng/password';
import { ButtonModule } from 'primeng/button';
import { FocusTrapModule } from 'primeng/focustrap';
import { BackLogoWrite } from "../../../common-ui/back-logo-write/back-logo-write";
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-login-page',
  standalone: true,
  imports: [ ReactiveFormsModule, FormsModule, FloatLabelModule, InputTextModule, InputIconModule, IconFieldModule, PasswordModule, ButtonModule, FocusTrapModule, BackLogoWrite, RouterLink],
  templateUrl: './login-page.html',
  styleUrl: './login-page.scss',
})
export class LoginPage {
    FormAuth!: FormGroup;
    username: string = '';
    password: string = '';
    
    constructor(private fb: FormBuilder) {
    this.FormAuth = this.fb.group({
        username: ['', [
            Validators.required,
            Validators.maxLength(50),
        ]],
        password: ['', [
            Validators.required,
            Validators.minLength(8),
            Validators.maxLength(50),
            Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/)
        ]]
    });
}
}
