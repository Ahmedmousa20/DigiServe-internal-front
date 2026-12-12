import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AccompanyingCommercialModificationComponent } from './accompanying-commercial-modification.component';

describe('AccompanyingCommercialModificationComponent', () => {
  let component: AccompanyingCommercialModificationComponent;
  let fixture: ComponentFixture<AccompanyingCommercialModificationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AccompanyingCommercialModificationComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AccompanyingCommercialModificationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
