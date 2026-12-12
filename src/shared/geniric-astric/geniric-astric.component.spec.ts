import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GeniricAstricComponent } from './geniric-astric.component';

describe('GeniricAstricComponent', () => {
  let component: GeniricAstricComponent;
  let fixture: ComponentFixture<GeniricAstricComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GeniricAstricComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GeniricAstricComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
