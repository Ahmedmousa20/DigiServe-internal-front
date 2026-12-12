import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConsumptiveModificationRequestDecisionComponent } from './consumptive-modification-request-decision.component';

describe('ConsumptiveModificationRequestDecisionComponent', () => {
  let component: ConsumptiveModificationRequestDecisionComponent;
  let fixture: ComponentFixture<ConsumptiveModificationRequestDecisionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConsumptiveModificationRequestDecisionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ConsumptiveModificationRequestDecisionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
