import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ZadatakFormaComponent } from './zadatak-forma-component';

describe('ZadatakFormaComponent', () => {
  let component: ZadatakFormaComponent;
  let fixture: ComponentFixture<ZadatakFormaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ZadatakFormaComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ZadatakFormaComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
