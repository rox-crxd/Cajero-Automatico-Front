import { Injectable } from '@angular/core';

export interface Alerta {
  mensaje: string;
  tipo: 'success' | 'danger' | 'warning' | 'info';
}

@Injectable({
  providedIn: 'root'
})
export class AlertaService {

  alerta: Alerta | null = null;
  private timer: any;

  mostrar(mensaje: string, tipo: Alerta['tipo'] = 'success', segundos = 3): void {
    clearTimeout(this.timer);
    this.alerta = { mensaje, tipo };
    this.timer = setTimeout(() => this.alerta = null, segundos * 1000);
  }

  limpiar(): void {
    this.alerta = null;
  }
}