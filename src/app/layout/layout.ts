import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, Router } from '@angular/router';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  templateUrl: './layout.html'
})
export class LayoutComponent {

  constructor(private router: Router) {}

  logout() {
    localStorage.removeItem('login');
    this.router.navigate(['/login']);
  }

}