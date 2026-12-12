import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AccompanyingConsumptiveModificationComponent } from './accompanying-consumptive-modification.component';

describe('AccompanyingConsumptiveModificationComponent', () => {
  let component: AccompanyingConsumptiveModificationComponent;
  let fixture: ComponentFixture<AccompanyingConsumptiveModificationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AccompanyingConsumptiveModificationComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AccompanyingConsumptiveModificationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
