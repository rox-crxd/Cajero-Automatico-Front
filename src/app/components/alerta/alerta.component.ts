import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AlertaService } from '../../services/alerta.service';

@Component({
  selector: 'app-alerta',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div
      *ngIf="alertaService.alerta"
      class="alert alert-{{ alertaService.alerta.tipo }} alert-dismissible fade show"
      role="alert"
    >
      {{ alertaService.alerta.mensaje }}
      <button type="button" class="btn-close" (click)="alertaService.limpiar()"></button>
    </div>
  `
})
export class Alerta {
  constructor(public alertaService: AlertaService) {}
}