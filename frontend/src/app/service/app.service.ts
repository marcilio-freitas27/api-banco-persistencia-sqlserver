import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AppService {
  url: string
  codigo: any
  constructor(private http: HttpClient) {
    this.url = "http://localhost:5000";
  }

  getCodigo(){
    return this.codigo;
  }

  setCodigo(value: any){
    this.codigo = value;
  }

  getCorrentistas(): Observable<any>{
    let token = localStorage.getItem('access_token')!;
    // let token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwiaWF0IjoxNjc0Mzk3ODExfQ.K_l2b8lRzuXKKlQ4P6UaB03afS-5y-4M833WBES6rGM';
    const headers = {
      'content-type': 'application/json',
      'x-access-token': token
    }

    return this.http.get<any>(`${this.url}/correntista`,{
      'headers': new HttpHeaders(headers)
    });
  }

  getCorrentistasId(id: any): Observable<any>{
    return this.http.get(`${this.url}/correntista/${id}`)
  }

  sendCorrentistas(nome: string, email: string, saldo: any): Observable<any>{
    return this.http.post(`${this.url}/correntista`, {
      "NomeCorrentista": nome,
      "Email": email,
      "Saldo": saldo}
    );
  }

  sendDeposito(id: any, valor: any): Observable<any>{
    return this.http.post(`${this.url}/deposito`, {
      "CodigoCorrentista": id,
      "Valor": valor
    });
  }

  sendSaque(id: any, valor: any): Observable<any>{
    return this.http.post(`${this.url}/saque`, {
      "CodigoCorrentista": id,
      "Valor": valor
    });
  }

  sendPagamento(id: any, valor: any): Observable<any>{
    return this.http.post(`${this.url}/pagamento`, {
      "CodigoCorrentista": id,
      "Valor": valor
    });
  }

  sendTransferencia(codigo: number, codigoDestino: number, valor: number): Observable<any>{
    return this.http.post(`${this.url}/transferencia`, {
      "CodigoCorrentistaOrigem": codigo,
      "CodigoCorrentistaDestino": codigoDestino,
      "Valor": valor}
    );
  }


  sendExtrato(nome: any, dataInicial: any, dataFinal: any): Observable<any>{
    return this.http.get(`${this.url}/extrato/${nome}/${dataInicial}/${dataFinal}`)
  }

}
