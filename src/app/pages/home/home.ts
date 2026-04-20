import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule], // 👈 ESTA LÍNEA ES LA CLAVE
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class HomeComponent {

  modules = [
    { name: 'Logística', description: 'Gestión de almacén', icon: '📦' },
    { name: 'Ventas', description: 'Control de ventas', icon: '💰' },
    { name: 'RRHH', description: 'Gestión de personal', icon: '👥' },
    { name: 'Contabilidad', description: 'Finanzas', icon: '📊' }
  ];

}