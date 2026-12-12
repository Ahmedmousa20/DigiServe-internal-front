import { Component, OnInit, OnDestroy, Inject, inject } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ServiceService } from '@/services/features/service.service';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { Subject } from 'rxjs';
import { map, takeUntil } from 'rxjs/operators';
import { ServiceEntityTypeService } from '@/services/serviceEntityType.service';
import { ToastService } from '@/services/shared/toast-service.service';
import { LanguageService } from '@/services/shared/language.service';
import { LANGUAGE_ENUM } from '@/enums/language-enum';
import { DIALOG_ENUM } from '@/enums/dialog-enum';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';


interface CheckboxItem {
  id: string | number;
  label: string;
  labelEn: string;
  checked: boolean;
  value: any;
}

interface ServiceCategory {
  name: string;
  label: string;
  labelEn: string;
  items: CheckboxItem[];
  selectAll: boolean;
  nameAr: string;
}

@Component({
  selector: 'app-add-account-type-privileges-modal',
  imports: [ReactiveFormsModule, CommonModule, FormsModule,TranslatePipe],
  templateUrl: './add-account-type-privileges-modal.component.html',
  styleUrl: './add-account-type-privileges-modal.component.scss',
})
export class AddAccountTypePrivilegesModalComponent implements OnInit, OnDestroy {
  myForm = new FormGroup({});

  fkEntityTypeId: number | null = null;
  translateService = inject(TranslateService);

serviceCategories: ServiceCategory[] = [
  {
    name: 'meetings',
    label: 'خدمات الاجتماع',
    labelEn: 'Meeting Services',
    selectAll: false,
    items: [],
    nameAr: 'الاجتماعات',
  },
  {
    name: 'exhibitions',
    label: 'خدمات المعرض',
    labelEn: 'Exhibition Services',
    selectAll: false,
    items: [],
    nameAr: 'المعارض',
  },
  {
    name: 'conferences',
    label: 'خدمات المؤتمرات',
    labelEn: 'Conference Services',
    selectAll: false,
    items: [],
    nameAr: 'المؤتمرات',
  },
];

  private destroy$ = new Subject<void>();
  servicesByEachEntityType: any;
  isLoading = true;
  isSubmitting = false;
  selectedServiceIds: Set<number> = new Set();

  constructor(
    private serviceService: ServiceService,
    public dialogRef: MatDialogRef<AddAccountTypePrivilegesModalComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    console.log('Dialog data:', data);
    // Get fkEntityTypeId from dialog data
    if (data) {
      this.fkEntityTypeId = data.model;
    }
  }
  serviceEntityTypeService = inject(ServiceEntityTypeService);
  toastr = inject(ToastService);
  languageService = inject(LanguageService);

  get isEn(): boolean {
    return this.languageService.getCurrentLanguage() === LANGUAGE_ENUM.ENGLISH;
  }



  updateCheckboxSelection(): void {
    this.serviceCategories.forEach((category) => {
      // Skip first item (index 0) which is not checkable
      category.items.forEach((item) => {
        if (this.selectedServiceIds.has(Number(item.id))) {
          item.checked = true;
        }
      });
    });
  }
  getSelectedValues(): any[] {
    const selectedValues: any[] = [];
    this.serviceCategories.forEach((category) => {
      // Skip first item (index 0) which is not checkable
      category.items.forEach((item) => {
        if (item.checked) {
          selectedValues.push({
            category: category.nameAr,
            id: item.id,
            label: item.label,
            labelEn: item.labelEn,
            value: item.value,
          });
        }
      });
    });
    return selectedValues;
  }

  GetServicesByEntityType(entityTypeId: number) {
    this.serviceEntityTypeService.getServicesByEntityType(entityTypeId).subscribe({
      next: (response) => {
        this.servicesByEachEntityType = response;
        if (response.data && Array.isArray(response.data)) {
          this.selectedServiceIds.clear();
          response.data.forEach((s: any) => {
            const id = s.fkServiceId || s.serviceId || s.id;
            if (id) this.selectedServiceIds.add(Number(id));
          });
          this.updateCheckboxSelection();
        }
        console.log(`Services for Entity Type ${entityTypeId}:`, this.servicesByEachEntityType.data);
      },
      error: (err) =>
        console.error(`Error fetching services for entity type ${entityTypeId}:`, err),
    });
  }

  /** Build payload matching { fkServiceId, fkEntityTypeId } */
  private buildServiceEntityTypePayload(): {
    fkServiceId: number;
    fkEntityTypeId: number | null;
  }[] {
    const selected = this.getSelectedValues();
    return selected.map((s) => ({
      fkServiceId: Number(s.value ?? s.id),
      fkEntityTypeId: this.fkEntityTypeId ?? null,
    }));
  }
  submit(): void {
    const payload = this.buildServiceEntityTypePayload();

    // Validate payload
    if (!payload || payload.length === 0) {
      console.error('No services selected');
      this.toastr.show(
        'error',
        this.isEn ? 'Please select at least one service' : 'يرجى تحديد خدمة واحدة على الأقل',
        this.isEn ? 'Operation Failed' : 'فشلت العملية'
      );
      return;
    }

    this.isSubmitting = true;
    console.log('ServiceEntityType payload to send:', payload);

    // Call API to save bulk ServiceEntityType records
    this.serviceEntityTypeService
      .BulkServiceEntityType(payload)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (response) => {
          console.log('Bulk service entity type response:', response);
          this.isSubmitting = false;
          this.toastr.show(
            'success',
            this.isEn ? 'Privileges assigned successfully' : 'تم تعيين الصلاحيات بنجاح',
            this.isEn ? 'Success' : 'تم بنجاح'
          );
          // Close dialog with success response
          this.dialogRef.close(DIALOG_ENUM.OK);
        },
        error: (error) => {
          console.error('Error creating ServiceEntityType records:', error);
          this.isSubmitting = false;
          this.toastr.show(
            'error',
            this.isEn ? 'Error assigning privileges' : 'حدث خطأ أثناء تعيين الصلاحيات',
            this.isEn ? 'Error' : 'خطأ'
          );
        },
      });
  }

  ngOnInit(): void {
    this.loadServices();
    this.GetServicesByEntityType(this.fkEntityTypeId ?? 0);
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private loadServices(): void {
    this.isLoading = true;
    this.serviceService
      .load()
      .pipe(takeUntil(this.destroy$),map((services: any[]) => services.filter(s => s.parentServiceId != null))) // Only top-level services
      .subscribe({
        next: (services: any[]) => {
          this.populateServiceCategories(services);
          this.updateCheckboxSelection();
          this.isLoading = false;
        },
        error: (error) => {
          console.error('Error loading services:', error);
          this.isLoading = false;
        },
      });
  }

  private populateServiceCategories(services: any[]): void {
    const categoryMapping = {
      meetings: ['meeting', 'اجتماع', 'workshop', 'ورشة', 'lecture', 'محاضرة', 'training', 'تدريب'],
      exhibitions: ['expo', 'معرض', 'exhibition', 'عرض'],
      conferences: ['conference', 'مؤتمر', 'forum', 'منتدى', 'seminar', 'ندوة', 'meetup', 'ملتقى'],
    };

    // Clear existing items
    this.serviceCategories.forEach((cat) => (cat.items = []));

    services.forEach((service) => {
      const serviceName = (service.nameAr || service.name || service.nameEn || '').toLowerCase();
      const checkboxItem: CheckboxItem = {
        id: service.id,
        label: service.nameAr || service.name || service.nameEn,
        checked: false,
        value: service.id,
        labelEn: service.nameEn || service.name || service.nameAr,
      };

      // Map service to category based on keywords
      let categorized = false;
      for (const [categoryName, keywords] of Object.entries(categoryMapping)) {
        if ((keywords as string[]).some((keyword) => serviceName.includes(keyword))) {
          const category = this.serviceCategories.find((c) => c.name === categoryName);
          if (category) {
            category.items.push(checkboxItem);
            categorized = true;
            break;
          }
        }
      }

      // If not categorized, add to first category
      if (!categorized && this.serviceCategories.length > 0) {
        this.serviceCategories[0].items.push(checkboxItem);
      }
    });
  }
}
