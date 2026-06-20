import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { AuthService } from '../../services/auth-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login-component',
  imports: [ FormsModule, MatCardModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  templateUrl: './login-component.html',
  styleUrl: './login-component.css',
})
export class LoginComponent {
  username = signal('');
  password = signal('');
  errorMessage = signal('');

  constructor(private authService:AuthService,private router:Router){}

  prijavi(){
    if(!this.username() || !this.password()){
      this.errorMessage.set('Unesite korisnicko ime i lozinku');
      return;
    }
    this.authService.login(this.username(),this.password()).subscribe({
      next:(response)=>{
        this.authService.sacuvajToken(response.token);
        this.router.navigate(['/projekti']);
      },
      error:()=>{
        this.errorMessage.set('Pogresno korisnicko ime ili lozinka');
      }
    });
  }
}
