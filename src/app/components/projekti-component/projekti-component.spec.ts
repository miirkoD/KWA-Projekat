import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProjektiComponent } from './projekti-component';

describe('ProjektiComponent', () => {
  let component: ProjektiComponent;
  let fixture: ComponentFixture<ProjektiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProjektiComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ProjektiComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
