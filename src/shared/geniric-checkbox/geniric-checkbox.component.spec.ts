import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GeniricCheckboxComponent } from './geniric-checkbox.component';

describe('GeniricCheckboxComponent', () => {
  let component: GeniricCheckboxComponent;
  let fixture: ComponentFixture<GeniricCheckboxComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GeniricCheckboxComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GeniricCheckboxComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
