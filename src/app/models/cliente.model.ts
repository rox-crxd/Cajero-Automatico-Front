export interface ClienteRequest {
    dni:string;
    nombre:string;
    apellido:string;
    email:string;
    telefono:string;
    password:string;
}

export interface LoginRequest {
    dni:string;
    password:string;
}

export interface ClienteResponse {
    id:number;
    dni:string;
    nombre:string;
    apellido:string;
    email:string;
    telefono:string;
    activo:boolean;
    fechaRegistro:string;
    cuentas:CuentaResponse[];
}

export interface CuentaResponse{
    id:number;
    numeroCuenta:string;
    tipoCuenta:string;
    saldo:number;
    activa:boolean;
    fechaApertura:string;
    nombreCliente:string;
}

export interface CuentaRequest{
    clienteId:number;
    tipoCuenta:string;
}
