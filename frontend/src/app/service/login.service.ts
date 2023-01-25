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

  login(usuario: any, senha:any): Observable<any>{
    let result: any;
    this.http.get(`${this.url}/correntista`).subscribe(
      {
      next: (res: any) => {
        let count = 0;
        res.map((data: any)=> {
          if (data.NomeCorrentista === usuario && data.Email === senha){
            console.log(data.NomeCorrentista)
            this.app.setCodigo(data.CodigoCorrentista)
            this.loginToken(usuario, senha);
            localStorage.setItem('dados', usuario + ' ' + ' ' + senha);
            // localStorage.setItem('access_token', 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwiaWF0IjoxNjc0Mzk3ODExfQ.K_l2b8lRzuXKKlQ4P6UaB03afS-5y-4M833WBES6rGM');
            count++
            result = this.route.navigate(['/layout/home']);
          }
        });
        if(count === 0){
          result =  window.alert('Usuario ou senha incorretos.')
        }
      }
    })
    return result;
  }

  loginToken(usuario: any, senha: any): Observable<boolean> {
    console.log(usuario)
    return this.http
      .post<{token: string}>(`${this.url}/login`, { usuario: usuario , senha: senha})
      .pipe(
        map((result: { token: string; }) => {
          console.log(usuario)
          localStorage.setItem('access_token', result.token);
          return true;
        }
      )
    )
  }

  public get loggedIn(): boolean {
    return localStorage.getItem('dados') !== null;
  }

  logout(): void{
    localStorage.removeItem('dados');
    localStorage.removeItem('access_token');
    localStorage.clear();
    this.route.navigate(['/login']);
  }

}
