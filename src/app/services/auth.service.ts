import { Injectable } from "@angular/core";
import { ClienteResponse } from "../models/cliente.model";

@Injectable({
    providedIn: 'root'
})

export class AuthService{

    private readonly KEY = 'cliente_sesion';

    guardarSesion(cliente: ClienteResponse): void {
        localStorage.setItem(this.KEY, JSON.stringify(cliente));
    }

    obtenerSesion(): ClienteResponse | null {
        const data = localStorage.getItem(this.KEY);
        return data ? JSON.parse(data) : null;
    }

    cerrarSesion(): void {
        localStorage.removeItem(this.KEY);
    }

    estaAutenticado(): boolean {
        return this.obtenerSesion() !== null;
    }

}