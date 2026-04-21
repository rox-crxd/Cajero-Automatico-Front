import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Navbar } from '../navbar/navbar';
import { Alerta } from '../alerta/alerta.component';
import { CuentaService } from '../../services/cuenta.service';
import { ClienteService } from '../../services/cliente.service';
import { AlertaService } from '../../services/alerta.service';
import { CuentaResponse, ClienteResponse } from '../../models/cliente.model';

@Component({
  selector: 'app-cuentas',
  standalone: true,
  imports: [CommonModule, FormsModule, Navbar, Alerta],
  templateUrl: './cuentas.html'
})
export class Cuentas implements OnInit {

  clientes: ClienteResponse[] = [];
  cuentas: CuentaResponse[] = [];
  mostrarFormulario = false;
  clienteIdSeleccionado: number | null = null;
  tipoCuenta = 'AHORROS';
  filtroDni = '';

  constructor(
    private cuentaService: CuentaService,
    private clienteService: ClienteService,
    public alertaService: AlertaService
  ) {}

  ngOnInit(): void {
    this.cargarClientes();
  }

  cargarClientes(): void {
    this.clienteService.listarTodos().subscribe({
      next: (data) => this.clientes = data
    });
  }

  seleccionarCliente(clienteId: number): void {
    this.clienteIdSeleccionado = clienteId;
    this.cuentaService.listarPorCliente(clienteId).subscribe({
      next: (data) => this.cuentas = data,
      error: () => this.alertaService.mostrar('Error al cargar cuentas', 'danger')
    });
  }

  crear(): void {
    if (!this.clienteIdSeleccionado) {
      this.alertaService.mostrar('Selecciona un cliente primero', 'warning');
      return;
    }
    this.cuentaService.crear({
      clienteId: this.clienteIdSeleccionado,
      tipoCuenta: this.tipoCuenta
    }).subscribe({
      next: () => {
        this.alertaService.mostrar('Cuenta creada correctamente', 'success');
        this.mostrarFormulario = false;
        this.seleccionarCliente(this.clienteIdSeleccionado!);
      },
      error: (err) => this.alertaService.mostrar(err.error?.error || 'Error al crear cuenta', 'danger')
    });
  }

  activar(id: number): void {
    this.cuentaService.activar(id).subscribe({
      next: () => {
        this.alertaService.mostrar('Cuenta activada', 'success');
        this.seleccionarCliente(this.clienteIdSeleccionado!);
      }
    });
  }

  desactivar(id: number): void {
    if (confirm('¿Desactivar esta cuenta?')) {
      this.cuentaService.desactivar(id).subscribe({
        next: () => {
          this.alertaService.mostrar('Cuenta desactivada', 'warning');
          this.seleccionarCliente(this.clienteIdSeleccionado!);
        }
      });
    }
  }

  get clientesFiltrados(): ClienteResponse[] {
    if (!this.filtroDni.trim()) return this.clientes;
    return this.clientes.filter(c =>
      c.dni.includes(this.filtroDni) ||
      c.nombre.toLowerCase().includes(this.filtroDni.toLowerCase())
    );
  }

  clienteSeleccionado(): ClienteResponse | undefined {
    return this.clientes.find(c => c.id === this.clienteIdSeleccionado);
  }
}