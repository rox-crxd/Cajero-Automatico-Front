import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Navbar } from '../navbar/navbar';
import { Alerta } from '../alerta/alerta.component';
import { ClienteService } from '../../services/cliente.service';
import { AlertaService } from '../../services/alerta.service';
import { ClienteResponse, ClienteRequest } from '../../models/cliente.model';

@Component({
  selector: 'app-clientes',
  standalone: true,
  imports: [CommonModule, FormsModule, Navbar, Alerta],
  templateUrl: './clientes.html'
})
export class Clientes implements OnInit {

  clientes: ClienteResponse[] = [];
  mostrarFormulario = false;
  modoEdicion = false;
  clienteEditandoId: number | null = null;
  busquedaDni = '';

  formulario: ClienteRequest = this.formularioVacio();

  constructor(
    private clienteService: ClienteService,
    public alertaService: AlertaService
  ) {}

  ngOnInit(): void {
    this.cargarClientes();
  }

  formularioVacio(): ClienteRequest {
    return { dni: '', nombre: '', apellido: '', email: '', telefono: '', password: '' };
  }

  cargarClientes(): void {
    this.clienteService.listarTodos().subscribe({
      next: (data) => this.clientes = data,
      error: () => this.alertaService.mostrar('Error al cargar clientes', 'danger')
    });
  }

  buscarPorDni(): void {
    if (!this.busquedaDni.trim()) {
      this.cargarClientes();
      return;
    }
    this.clienteService.buscarPorDni(this.busquedaDni).subscribe({
      next: (c) => this.clientes = [c],
      error: () => this.alertaService.mostrar('Cliente no encontrado', 'warning')
    });
  }

  abrirFormularioNuevo(): void {
    this.formulario = this.formularioVacio();
    this.modoEdicion = false;
    this.clienteEditandoId = null;
    this.mostrarFormulario = true;
  }

  abrirFormularioEdicion(cliente: ClienteResponse): void {
    this.formulario = {
      dni: cliente.dni,
      nombre: cliente.nombre,
      apellido: cliente.apellido,
      email: cliente.email,
      telefono: cliente.telefono,
      password: ''
    };
    this.modoEdicion = true;
    this.clienteEditandoId = cliente.id;
    this.mostrarFormulario = true;
  }

  guardar(): void {
    if (this.modoEdicion && this.clienteEditandoId) {
      this.clienteService.actualizar(this.clienteEditandoId, this.formulario).subscribe({
        next: () => {
          this.alertaService.mostrar('Cliente actualizado correctamente', 'success');
          this.cerrarFormulario();
          this.cargarClientes();
        },
        error: (err) => this.alertaService.mostrar(err.error?.error || 'Error al actualizar', 'danger')
      });
    } else {
      this.clienteService.registrar(this.formulario).subscribe({
        next: () => {
          this.alertaService.mostrar('Cliente registrado correctamente', 'success');
          this.cerrarFormulario();
          this.cargarClientes();
        },
        error: (err) => this.alertaService.mostrar(err.error?.error || 'Error al registrar', 'danger')
      });
    }
  }

  activar(id: number): void {
    this.clienteService.activar(id).subscribe({
      next: () => {
        this.alertaService.mostrar('Cliente activado', 'success');
        this.cargarClientes();
      }
    });
  }

  desactivar(id: number): void {
    if (confirm('¿Desactivar este cliente?')) {
      this.clienteService.eliminar(id).subscribe({
        next: () => {
          this.alertaService.mostrar('Cliente desactivado', 'warning');
          this.cargarClientes();
        }
      });
    }
  }

  cerrarFormulario(): void {
    this.mostrarFormulario = false;
    this.formulario = this.formularioVacio();
    this.modoEdicion = false;
    this.clienteEditandoId = null;
  }
}