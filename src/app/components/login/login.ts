import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ClienteService } from '../../services/cliente.service';
import { AuthService } from '../../services/auth.service';
import { AlertaService } from '../../services/alerta.service';
import { Alerta } from '../alerta/alerta.component';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, Alerta],
  templateUrl: './login.html'
})
export class Login {

  dni = '';
  password = '';
  cargando = false;
  error: string = ''; // 

  constructor(
    private clienteService: ClienteService,
    private authService: AuthService,
    private router: Router,
    private alertaService: AlertaService 
  ) {}

  iniciarSesion(): void {
    if (!this.dni.trim() || !this.password.trim) {
      this.alertaService.mostrar('Complete todos los campos', 'warning');
      return;
    }
    if(this.dni.length !== 8){
      this.alertaService.mostrar('El DNI debe tener 8 dígitos', 'warning');
      return ;
    }

    this.cargando = true;

    this.clienteService.login({ dni: this.dni, password: this.password }).subscribe({
      next: (cliente) => {
        this.authService.guardarSesion(cliente);
        this.router.navigate(['/dashboard']);
      },
      error: (err) => {
        this.alertaService.mostrar(err.error?.error || 'DNI o contraseña incorrectas', 'danger');
        this.cargando = false;
      }
    });
  }
  soloNumeros(event: KeyboardEvent): boolean{
    return /[0-9]/.test(event.key);
  }
}
