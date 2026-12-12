import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminLinkedAccountDetailsComponent } from './admin-linked-account-details.component';

describe('AdminLinkedAccountDetailsComponent', () => {
  let component: AdminLinkedAccountDetailsComponent;
  let fixture: ComponentFixture<AdminLinkedAccountDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminLinkedAccountDetailsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdminLinkedAccountDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
