import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Navbar } from '../navbar/navbar';
import { Alerta } from '../alerta/alerta.component';
import { MovimientoService } from '../../services/movimiento.service';
import { AlertaService } from '../../services/alerta.service';
import { MovimientoResponse } from '../../models/movimiento.model';

@Component({
  selector: 'app-movimientos',
  standalone: true,
  imports: [CommonModule, FormsModule, Navbar, Alerta],
  templateUrl: './movimientos.html'
})
export class Movimientos {

  operacion = 'deposito';
  numeroCuenta = '';
  monto = 0;
  descripcion = '';
  numeroCuentaDestino = '';
  movimientos: MovimientoResponse[] = [];
  cargando = false;

  constructor(
    private movimientoService: MovimientoService,
    public alertaService: AlertaService
  ) {}

  ejecutar(): void {
    if (!this.numeroCuenta || this.monto <= 0) {
      this.alertaService.mostrar('Complete los campos obligatorios', 'warning');
      return;
    }
    this.cargando = true;

    const request = {
      numeroCuenta: this.numeroCuenta,
      monto: this.monto,
      descripcion: this.descripcion,
      numeroCuentaDestino: this.numeroCuentaDestino
    };

    const op$ =
      this.operacion === 'deposito'      ? this.movimientoService.depositar(request) :
      this.operacion === 'retiro'        ? this.movimientoService.retirar(request) :
                                           this.movimientoService.transferir(request);

    op$.subscribe({
      next: () => {
        this.alertaService.mostrar('Operación realizada con éxito ✓', 'success');
        this.monto = 0;
        this.descripcion = '';
        this.numeroCuentaDestino = '';
        this.cargarMovimientos();
        this.cargando = false;
      },
      error: (err) => {
        this.alertaService.mostrar(err.error?.error || 'Error en la operación', 'danger');
        this.cargando = false;
      }
    });
  }

  cargarMovimientos(): void {
    if (!this.numeroCuenta) return;
    this.movimientoService.listarPorCuenta(this.numeroCuenta).subscribe({
      next: (data) => this.movimientos = data
    });
  }

  getBadgeClass(tipo: string): string {
    return (tipo === 'DEPOSITO' || tipo === 'TRANSFERENCIA_RECIBIDA') ? 'bg-success' : 'bg-danger';
  }
}