import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css'] 
})
export class LoginComponent {

  usuario = '';
  password = '';

  constructor(private router: Router) {}

  login() {
    if (this.usuario === 'bruno' && this.password === '1234') {
      localStorage.setItem('login', 'true');
      this.router.navigate(['']);
    } else {
      alert('Credenciales incorrectas');
    }
  }

}