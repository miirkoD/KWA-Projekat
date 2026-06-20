import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetaljiProjektaComponent } from './detalji-projekta-component';

describe('DetaljiProjektaComponent', () => {
  let component: DetaljiProjektaComponent;
  let fixture: ComponentFixture<DetaljiProjektaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DetaljiProjektaComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(DetaljiProjektaComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
