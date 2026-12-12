import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

import { PageBreadcrumbComponent } from './page-breadcrumb.component';
import { DynamicNavigationService } from '@/services/features/application-inbox-request/dynamic-navigation.Service';

describe('PageBreadcrumbComponent', () => {
  let fixture: ComponentFixture<PageBreadcrumbComponent>;
  let component: PageBreadcrumbComponent;
  let homeRoute: string;

  const crumbs = () =>
    Array.from(fixture.nativeElement.querySelectorAll('.p-breadcrumb-item-label')).map((el) =>
      (el as HTMLElement).textContent?.trim()
    );

  const links = () =>
    Array.from(fixture.nativeElement.querySelectorAll('a.p-breadcrumb-item-link')).map((el) => ({
      text: (el as HTMLElement).textContent?.trim(),
      href: (el as HTMLAnchorElement).getAttribute('href'),
    }));

  async function setup(items?: any[]) {
    await TestBed.configureTestingModule({
      imports: [PageBreadcrumbComponent, TranslateModule.forRoot()],
      providers: [
        provideRouter([]),
        { provide: DynamicNavigationService, useValue: { gotToHomeRoute: () => homeRoute } },
      ],
    }).compileComponents();

    const translate = TestBed.inject(TranslateService);
    translate.setTranslation('ar', {
      COMMON: { HOME: 'الرئيسية', REQUEST_DETAILS: 'تفاصيل الطلب' },
      VISA_LIST: { MY_TASKS: 'المهام الخاصة بي', PENDING_LIST: 'قائمة الانتظار' },
    });
    translate.use('ar');

    fixture = TestBed.createComponent(PageBreadcrumbComponent);
    component = fixture.componentInstance;
    if (items !== undefined) {
      component.items = items;
    }
    fixture.detectChanges();
  }

  beforeEach(() => {
    homeRoute = 'officer-home';
    TestBed.resetTestingModule();
  });

  it('prepends a translated Home crumb that links to the home page', async () => {
    await setup([{ label: 'COMMON.REQUEST_DETAILS' }]);

    expect(crumbs()).toEqual(['الرئيسية', 'تفاصيل الطلب']);
    expect(links()).toEqual([{ text: 'الرئيسية', href: '/officer-home' }]);
  });

  it('renders the current page crumb as text, not a link', async () => {
    await setup([{ label: 'COMMON.REQUEST_DETAILS' }]);

    expect(links().length).toBe(1);
    expect(
      fixture.nativeElement.querySelector('.p-breadcrumb-item-label.current-page').textContent.trim()
    ).toBe('تفاصيل الطلب');
  });

  it('renders no home icon', async () => {
    await setup([{ label: 'COMMON.REQUEST_DETAILS' }]);

    expect(fixture.nativeElement.querySelector('.pi-home')).toBeNull();
    expect(fixture.nativeElement.querySelector('.p-breadcrumb-home-item')).toBeNull();
  });

  it('passes plain-text labels through untouched when no translation key matches', async () => {
    await setup([{ label: 'طلبات الترخيص المتعلقة بموقع الفعالية' }]);

    expect(crumbs()).toEqual(['الرئيسية', 'طلبات الترخيص المتعلقة بموقع الفعالية']);
  });

  it('keeps multiple crumbs in order after Home', async () => {
    await setup([{ label: 'VISA_LIST.MY_TASKS' }, { label: 'VISA_LIST.PENDING_LIST' }]);

    expect(crumbs()).toEqual(['الرئيسية', 'المهام الخاصة بي', 'قائمة الانتظار']);
  });

  it('renders a crumb that carries its own routerLink as a link', async () => {
    await setup([
      { label: 'VISA_LIST.MY_TASKS', routerLink: '/pending-list-container' },
      { label: 'VISA_LIST.PENDING_LIST' },
    ]);

    expect(links()).toEqual([
      { text: 'الرئيسية', href: '/officer-home' },
      { text: 'المهام الخاصة بي', href: '/pending-list-container' },
    ]);
  });

  it('shows only the Home crumb when items are not set', async () => {
    await setup();

    expect(crumbs()).toEqual(['الرئيسية']);
  });

  it('sends guests to login when no home route resolves', async () => {
    homeRoute = '404';
    await setup([{ label: 'COMMON.REQUEST_DETAILS' }]);

    expect(links()).toEqual([{ text: 'الرئيسية', href: '/login' }]);
  });
});
