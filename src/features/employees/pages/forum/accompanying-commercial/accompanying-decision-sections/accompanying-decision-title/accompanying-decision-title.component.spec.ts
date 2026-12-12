import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AccompanyingDecisionTitleComponent } from './accompanying-decision-title.component';

describe('AccompanyingDecisionTitleComponent', () => {
  let component: AccompanyingDecisionTitleComponent;
  let fixture: ComponentFixture<AccompanyingDecisionTitleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AccompanyingDecisionTitleComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AccompanyingDecisionTitleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
