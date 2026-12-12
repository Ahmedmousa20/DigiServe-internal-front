import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminLinkedAccountComponent } from './admin-linked-account.component';

describe('AdminLinkedAccountComponent', () => {
  let component: AdminLinkedAccountComponent;
  let fixture: ComponentFixture<AdminLinkedAccountComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminLinkedAccountComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdminLinkedAccountComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
