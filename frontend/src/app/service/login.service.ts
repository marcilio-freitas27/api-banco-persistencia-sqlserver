import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { AppService } from './app.service';
import { Observable, map } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LoginService {
  url: string;
  text: any
  constructor(
    private http: HttpClient,
    private route: Router,
    private app: AppService
    ) {
    this.url = 'http://localhost:5000';
  }

  loginToken(usuario: any, senha: any): Observable<any> {
    return this.http
      .post<{token: string, codigo: number}>(`${this.url}/login`, { usuario: usuario , senha: senha})
      .pipe(
        map((result: { token: string, codigo: number }) => {
          console.log(result);
          this.app.setCodigo(result.codigo);
          localStorage.setItem('access_token', result.token);
          return this.route.navigate(['/layout/home']);
        }
      )
    )
  }

  public get loggedIn(): boolean {
    return localStorage.getItem('access_token') !== null;
  }

  logout(): void{
    localStorage.removeItem('dados');
    localStorage.removeItem('access_token');
    localStorage.clear();
    this.route.navigate(['/login']);
  }

}
