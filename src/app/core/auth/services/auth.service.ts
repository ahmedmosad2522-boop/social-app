import { environment } from './../../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthService {

  private readonly httpClient = inject(HttpClient);
  private readonly router = inject(Router);



  singUp(data:object):Observable<any> {
    return this.httpClient.post( environment.baseUrl +  'users/signup', data);
  }

  singIn(data:object):Observable<any> {
    return this.httpClient.post( environment.baseUrl +  'users/signin' , data);
  }

  logOut() :void {
    localStorage.removeItem('socialToken');
    this.router.navigate(['/login'])
  }

}
