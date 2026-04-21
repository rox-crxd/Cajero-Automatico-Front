import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";
import { ClienteRequest, ClienteResponse, LoginRequest, CuentaRequest, CuentaResponse} from "../models/cliente.model";

@Injectable({
    providedIn: 'root'
})
export class ClienteService{
    private apiUrl = 'http://localhost:8080/api/clientes';

    constructor(private http:HttpClient){}

    registrar(cliente: ClienteRequest):Observable<ClienteResponse>{
        return this.http.post<ClienteResponse>(`${this.apiUrl}/registro`,cliente);
    }

    login(request:LoginRequest): Observable<ClienteResponse>{
        return this.http.post<ClienteResponse>(`${this.apiUrl}/login`, request);
    }

    listarTodos():Observable<ClienteResponse[]> {
        return this.http.get<ClienteResponse[]>(this.apiUrl);
    }

    buscarPorId(id:number):Observable<ClienteResponse>{
        return this.http.get<ClienteResponse>(`${this.apiUrl}/${id}`);
    }

    buscarPorDni(dni:string):Observable<ClienteResponse>{
        return this.http.get<ClienteResponse>(`${this.apiUrl}/dni/${dni}`);
    }

    actualizar(id: number, cliente: Partial<ClienteRequest>): Observable<ClienteResponse> {
        return this.http.put<ClienteResponse>(`${this.apiUrl}/${id}`, cliente);
    }

    eliminar(id:number):Observable<void>{
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
    activar(id: number): Observable<void> {
  return this.http.patch<void>(`${this.apiUrl}/${id}/activar`, {});
}
}
