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
import { AuthService } from '../../../services/auth-service';

@Component({
  selector: 'app-register-page',
  standalone: true,
  imports: [ReactiveFormsModule, FormsModule, FloatLabelModule, InputTextModule, InputIconModule, IconFieldModule, PasswordModule, ButtonModule, FocusTrapModule, BackLogoWrite, RouterLink],
  templateUrl: './register-page.html',
  styleUrl: './register-page.scss',
})
export class RegisterPage {
FormRegistration: FormGroup;
email: string = '';
password: string = '';
username: string = '';

constructor(private fb: FormBuilder, private authService: AuthService) {
    
    this.FormRegistration = this.fb.group({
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
        ]],
        username: ['', [
            Validators.required,
            Validators.maxLength(50),
        ]]
    });
}
    onSubmit(){
        if(this.FormRegistration.valid){
        }
    }

}
