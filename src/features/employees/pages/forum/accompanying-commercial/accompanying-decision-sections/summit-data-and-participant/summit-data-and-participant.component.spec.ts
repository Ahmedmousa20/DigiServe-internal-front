import { LANGUAGE_ENUM } from '@/enums/language-enum';
import { LOOKUP_TYPE_ENUM } from '@/enums/lookup-type-enum';
import { RegionService } from '@/services/lookups/region.service';
import { LanguageService } from '@/services/shared/language.service';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TranslateModule } from '@ngx-translate/core';
import { of } from 'rxjs';

import { SummitDataAndParticipantComponent } from './summit-data-and-participant.component';

describe('SummitDataAndParticipantComponent', () => {
  let fixture: ComponentFixture<SummitDataAndParticipantComponent>;
  let getLookupTypeId: jasmine.Spy;

  beforeEach(async () => {
    getLookupTypeId = jasmine
      .createSpy('getLookupTypeId')
      .and.returnValue(of([{ id: 42, lookupEn: 'Food' }]));
    await TestBed.configureTestingModule({
      imports: [SummitDataAndParticipantComponent, TranslateModule.forRoot()],
      providers: [
        {
          provide: LanguageService,
          useValue: { getCurrentLanguage: () => LANGUAGE_ENUM.ENGLISH },
        },
        { provide: RegionService, useValue: { getLookupTypeId } },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(SummitDataAndParticipantComponent);
  });

  it('lists a custom product type alongside standard types', () => {
    fixture.componentRef.setInput('data', {
      accompanyingConsumptiveProducts: [{ productType: { lookupEn: 'Food' } }],
      otherProduct: 'Handmade crafts',
    });
    fixture.detectChanges();

    expect(productRows()).toEqual(['Food', 'Handmade crafts']);
  });

  it('lists a custom product type on its own', () => {
    fixture.componentRef.setInput('data', { otherProduct: 'Handmade crafts' });
    fixture.detectChanges();

    expect(productRows()).toEqual(['Handmade crafts']);
  });

  it('resolves a standard product type saved by ID alongside a custom type', () => {
    fixture.componentRef.setInput('data', {
      accompanyingConsumptiveProducts: [{ fkProductType: 42 }],
      otherProduct: 'Handmade crafts',
    });
    fixture.detectChanges();

    expect(getLookupTypeId).toHaveBeenCalledOnceWith(LOOKUP_TYPE_ENUM.PRODUCT_TYPE);
    expect(productRows()).toEqual(['Food', 'Handmade crafts']);
  });

  function productRows(): string[] {
    const section: HTMLElement = fixture.nativeElement;
    return Array.from(section.querySelectorAll('tbody td'), (cell) => cell.textContent!.trim());
  }
});
