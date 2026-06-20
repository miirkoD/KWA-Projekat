import { Component, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatToolbarModule } from '@angular/material/toolbar';
import { PRIORITET_OPCIJE, STATUS_OPCIJE, Zadatak } from '../../models/zadatak';
import { ZadatakService } from '../../services/zadatak-service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-zadatak-forma-component',
  imports: [FormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatToolbarModule
  ],
  templateUrl: './zadatak-forma-component.html',
  styleUrl: './zadatak-forma-component.css',
})
export class ZadatakFormaComponent implements OnInit {
  projektId!: number;
  zadatakId: number | null = null;
  jeIzmena = signal(false);

  statusOpcije = STATUS_OPCIJE;
  prioritetOpcije = PRIORITET_OPCIJE;

  opis = signal('');
  status = signal(0);
  prioritet = signal(0);

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private zadatakService: ZadatakService
  ){}

  ngOnInit(): void {
    this.projektId = Number(this.route.snapshot.paramMap.get('id'));
    const zadatakIdParam = this.route.snapshot.paramMap.get('zadatakId');

    if (zadatakIdParam) {
      this.jeIzmena.set(true);
      this.zadatakId = Number(zadatakIdParam);
      this.zadatakService.getById(this.zadatakId).subscribe({
        next: (data) => {
          this.opis.set(data.opis);
          this.status.set(data.status);
          this.prioritet.set(data.prioritet);
        },
        error: (err) => console.error('Greška pri učitavanju zadatka', err)
      });
  }
}

sacuvaj() {
    if (!this.opis()) return;

    const zadatakBezId: Omit<Zadatak, 'id'> = {
      projektId: this.projektId,
      opis: this.opis(),
      status: this.status(),
      prioritet: this.prioritet()
    };

    if (this.jeIzmena() && this.zadatakId) {
      const ceoZadatak: Zadatak = { id: this.zadatakId, ...zadatakBezId };
      this.zadatakService.izmeni(this.zadatakId, ceoZadatak).subscribe({
        next: () => this.nazad(),
        error: (err) => console.error('Greška pri izmeni', err)
      });
    } else {
      this.zadatakService.dodaj(zadatakBezId).subscribe({
        next: () => this.nazad(),
        error: (err) => console.error('Greška pri dodavanju', err)
      });
    }
  }

  nazad() {
    this.router.navigate(['/projekti', this.projektId]);
  }
}
