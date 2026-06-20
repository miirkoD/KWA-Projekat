import { HttpClient } from '@angular/common/http';
import { computed, Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Korisnik } from '../models/korisnik';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private apiUrl = 'http://localhost:3000'
  private readonly TOKEN_KEY ='token';
  private readonly USER_KEY ='korisnik';

  private readonly token = signal<string | null>(localStorage.getItem(this.TOKEN_KEY));
  private readonly korisnik = signal<Korisnik | null>(this.ucitajSacuvanogKorisnika());

  readonly jePrijavljen = computed(() => !!this.token());

  constructor(private http: HttpClient, private router: Router) {}

  login(username: string, password: string) {
    return this.http.post<{token:string}>(`${this.apiUrl}/login`, {username, password});
  }

  sacuvajToken(token:string){
    localStorage.setItem(this.TOKEN_KEY, token);
    this.token.set(token);
  }

  getToken():string | null{
    return this.token();
  }

  sacuvajKorisnika(korisnik:Korisnik){
    localStorage.setItem(this.USER_KEY,JSON.stringify(korisnik));
    this.korisnik.set(korisnik);
  }

  getKorisnik():Korisnik | null{
    return this.korisnik();
  }

  odjavi(){
    localStorage.removeItem(this.TOKEN_KEY);
    localStorage.removeItem(this.USER_KEY);
    this.token.set(null);
    this.korisnik.set(null);
    this.router.navigate(['/login']);
  }

  private ucitajSacuvanogKorisnika(): Korisnik | null {
    const data = localStorage.getItem(this.USER_KEY);
    return data ? JSON.parse(data) : null;
  }
}
