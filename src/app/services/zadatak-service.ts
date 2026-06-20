import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Zadatak } from '../models/zadatak';

@Injectable({
  providedIn: 'root',
})
export class ZadatakService {
  private apiUrl = 'http://localhost:3000/zadaci';
  
  constructor(private http: HttpClient) {}

  getSviZaProjekat(projekatId:number):Observable<Zadatak[]>{
    return this.http.get<Zadatak[]>(`${this.apiUrl}?projekatId=${projekatId}`);
  }

  getById(id:number):Observable<Zadatak>{
    return this.http.get<Zadatak>(`${this.apiUrl}/${id}`);
  }

  dodaj(zadatak:Omit<Zadatak,'id'>):Observable<Zadatak>{
    return this.http.post<Zadatak>(this.apiUrl, zadatak);
  }

  izmeni(id:number,zadatak:Zadatak):Observable<Zadatak>{
    return this.http.put<Zadatak>(`${this.apiUrl}/${id}`, zadatak);
  }

  obrisi(id:number):Observable<void>{
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
