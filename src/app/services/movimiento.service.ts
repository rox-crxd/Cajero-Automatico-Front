import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";
import { MovimientoRequest, MovimientoResponse } from "../models/movimiento.model";

@Injectable({
    providedIn: 'root'
})
export class MovimientoService {

    private apiUrl = 'http://localhost:8080/api/movimientos';

    constructor(private http:HttpClient){}

    depositar(request: MovimientoRequest):Observable<MovimientoResponse>{
        return this.http.post<MovimientoResponse>(`${this.apiUrl}/deposito`, request);
    }

    retirar(request:MovimientoRequest):Observable<MovimientoResponse>{
        return this.http.post<MovimientoResponse>(`${this.apiUrl}/retiro`, request);
    }

    transferir(request:MovimientoRequest):Observable<MovimientoResponse>{
        return this.http.post<MovimientoResponse>(`${this.apiUrl}/transferencia`, request);
    }
      
    listarPorCuenta(numeroCuenta: string): Observable<MovimientoResponse[]> {
    return this.http.get<MovimientoResponse[]>(`${this.apiUrl}/cuenta/${numeroCuenta}`);
  }
}