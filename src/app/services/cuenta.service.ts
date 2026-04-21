import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";
import { CuentaRequest, ClienteResponse, CuentaResponse } from "../models/cliente.model";

@Injectable({
    providedIn:'root'
})
export class CuentaService {

    private apiUrl = 'http://localhost:8080/api/cuentas';

    constructor(private http:HttpClient){}

    crear(cuenta:CuentaRequest):Observable<CuentaResponse>{
        return this.http.post<CuentaResponse>(this.apiUrl, cuenta);
    }

    buscarPorNumero(numeroCuenta:string):Observable<CuentaResponse>{
        return this.http.get<CuentaResponse>(`${this.apiUrl}/${numeroCuenta}`);
    }

    listarPorCliente(clienteId:number):Observable<CuentaResponse[]>{
        return this.http.get<CuentaResponse[]>(`${this.apiUrl}/cliente/${clienteId}`);
    }

    desactivar(id:number):Observable<void>{
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
    activar(id: number): Observable<void> {
  return this.http.patch<void>(`${this.apiUrl}/${id}/activar`, {});
}

}