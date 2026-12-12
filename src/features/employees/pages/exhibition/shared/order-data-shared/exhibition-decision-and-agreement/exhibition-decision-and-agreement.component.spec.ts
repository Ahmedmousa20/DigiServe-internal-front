import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExhibitionDecisionAndAgreementComponent } from './exhibition-decision-and-agreement.component';

describe('ExhibitionDecisionAndAgreementComponent', () => {
  let component: ExhibitionDecisionAndAgreementComponent;
  let fixture: ComponentFixture<ExhibitionDecisionAndAgreementComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExhibitionDecisionAndAgreementComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ExhibitionDecisionAndAgreementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
