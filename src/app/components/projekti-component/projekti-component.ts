import { Component, Signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { catchError, of } from 'rxjs';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatToolbarModule } from '@angular/material/toolbar';
import { Projekat } from '../../models/projekat';
import { ProjekatService } from '../../services/projekat-service';
import { AuthService } from '../../services/auth-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-projekti-component',
  imports: [MatCardModule, MatButtonModule, MatToolbarModule],
  templateUrl: './projekti-component.html',
  styleUrl: './projekti-component.css',
})
export class ProjektiComponent {
  readonly projekti: Signal<Projekat[]>;

  constructor(private projekatService:ProjekatService,
    private authService:AuthService,
    private router:Router
  ){
    this.projekti = toSignal(
      this.projekatService.getAll().pipe(
        catchError((err) => {
          console.log(err);
          return of<Projekat[]>([]);
        })
      ),
      { initialValue: [] as Projekat[] }
    );
  }

  otvoriDetalje(id:number){
    this.router.navigate(['/projekti',id]);
  }

  odjavi(){
    this.authService.odjavi();
  }
}
