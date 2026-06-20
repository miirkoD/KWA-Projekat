import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Projekat } from '../models/projekat';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ProjekatService {
  private apiUrl = 'http://localhost:3000/projekti';
  
  constructor(private http: HttpClient) {}

  getAll(): Observable<Projekat[]>{
    return this.http.get<Projekat[]>(this.apiUrl);
  }

  getById(id:number): Observable<Projekat>{
    return this.http.get<Projekat>(`${this.apiUrl}/${id}`);
  }

}
