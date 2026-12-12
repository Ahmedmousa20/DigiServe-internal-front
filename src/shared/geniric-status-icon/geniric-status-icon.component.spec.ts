import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GeniricStatusIconComponent } from './geniric-status-icon.component';

describe('GeniricStatusIconComponent', () => {
  let component: GeniricStatusIconComponent;
  let fixture: ComponentFixture<GeniricStatusIconComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GeniricStatusIconComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GeniricStatusIconComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
