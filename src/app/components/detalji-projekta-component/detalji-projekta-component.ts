import { Component, computed, Signal, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { catchError, of } from 'rxjs';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatTableModule } from '@angular/material/table';
import { MatToolbarModule } from '@angular/material/toolbar';
import { Projekat } from '../../models/projekat';
import { PRIORITET_LABELE, STATUS_LABELE, Zadatak } from '../../models/zadatak';
import { ActivatedRoute, Router } from '@angular/router';
import { ProjekatService } from '../../services/projekat-service';
import { ZadatakService } from '../../services/zadatak-service';

@Component({
  selector: 'app-detalji-projekta-component',
  imports: [FormsModule,
    MatToolbarModule,
    MatButtonModule,
    MatCardModule,
    MatTableModule,
    MatSelectModule,
    MatFormFieldModule],
  templateUrl: './detalji-projekta-component.html',
  styleUrl: './detalji-projekta-component.css',
})
export class DetaljiProjektaComponent {
  readonly projekat: Signal<Projekat | null>;
  private readonly zadaci = signal<Zadatak[]>([]);

  readonly statusLabele= STATUS_LABELE;
  readonly prioritetLabele= PRIORITET_LABELE;

  readonly filterStatus = signal<number | ''>('');
  readonly filterPrioritet = signal<number | ''>('');

  readonly filtriraniZadaci = computed(()=>{
    const status = this.filterStatus();
    const prioritet = this.filterPrioritet();
    return this.zadaci().filter(z=>{
      const statusOk = status === '' || z.status === status;
      const prioritetOk = prioritet === '' || z.prioritet === prioritet;
      return statusOk && prioritetOk;
    });
  });

  readonly kolone = ['opis', 'status', 'prioritet', 'akcije'];

  private readonly projekatId: number;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private projekatService: ProjekatService,
    private zadatakService: ZadatakService
  ) {
    this.projekatId = Number(this.route.snapshot.paramMap.get('id'));

    this.projekat = toSignal(
      this.projekatService.getById(this.projekatId).pipe(
        catchError((err)=>{
          console.error(err);
          return of<Projekat | null>(null);
        })
      ),
      { initialValue: null }
    );

    this.ucitajZadatke(this.projekatId);
  }

  ucitajZadatke(projekatId:number):void{
    this.zadatakService.getSviZaProjekat(projekatId).subscribe({
      next: (data)=> this.zadaci.set(data),
      error: (err)=>console.error(err)
    });
  }

  noviZadatak(){
    const id = this.projekat()?.id;
    this.router.navigate(['/projekti', id, 'zadaci', 'novi'])
  }

  izmeniZadatak(zadatakId:number){
    const id = this.projekat()?.id;
    this.router.navigate(['/projekti', id, 'zadaci', zadatakId, 'izmeni'])
  }

  obrisiZadatak(zadatakId:number){
    if(!confirm('Da li ste sigurni da želite da obrišete zadatak?')) return;

    this.zadatakService.obrisi(zadatakId).subscribe({
      next:()=>{
        this.zadaci.update(zadaci=>zadaci.filter(z=>z.id !== zadatakId));
      },
      error:(err)=>console.error(err)
    });
  }

  nazad(){
    this.router.navigate(['/projekti']);
  }
}
