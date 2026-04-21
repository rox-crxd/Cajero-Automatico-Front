export interface MovimientoRequest{
    numeroCuenta:string;
    monto:number;
    descripcion?:string;
    numeroCuentaDestino?:string;
}

export interface MovimientoResponse{
    id:number;
    tipoMovimiento:string;
    monto:number;
    saldoAnterior:number;
    saldoPosterior:number;
    descripcion:string;
    fechaMovimiento:string;
    numeroCuenta:string;
    cuentaDestino:string;
}