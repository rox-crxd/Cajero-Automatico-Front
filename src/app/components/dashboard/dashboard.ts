import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Navbar } from '../navbar/navbar';
import { ClienteService } from '../../services/cliente.service';
import { CuentaService } from '../../services/cuenta.service';
import { AuthService } from '../../services/auth.service';
import { ClienteResponse, CuentaResponse } from '../../models/cliente.model';
import {AlertaService } from '../../services/alerta.service';
import { Alerta } from '../alerta/alerta.component';



@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule, Navbar, Alerta],
  templateUrl: './dashboard.html'
})
export class Dashboard implements OnInit {

  cliente: ClienteResponse | null = null;
  totalClientes = 0;
  cuentas: CuentaResponse[] = [];
  cargando = true;

  constructor(
    private authService: AuthService,
    private clienteService: ClienteService,
    private cuentaService: CuentaService,
    private alertaService: AlertaService
  ) {}

  ngOnInit(): void {
    this.cliente = this.authService.obtenerSesion();

    this.clienteService.listarTodos().subscribe({
      next: (lista) => this.totalClientes = lista.length,
      error: () => this.alertaService.mostrar('Error al cargar datos', 'danger')
    });

    if (this.cliente?.id) {
      this.cuentaService.listarPorCliente(this.cliente.id).subscribe({
        next: (data) => {
          this.cuentas = data;
          this.cargando = false;
        },
        error: () => {
          this.alertaService.mostrar('Error al cargar cuentas', 'danger');
          this.cargando = false;
        }
      });
    } else {
      this.cargando = false;
    }
  }

  get totalCuentas(): number {
    return this.cuentas.length;
  }

  get saldoTotal(): number {
    return this.cuentas.reduce((acc, c) => acc + c.saldo, 0);
  }

  get cuentasActivas(): CuentaResponse[] {
    return this.cuentas.filter(c => c.activa);
  }
}