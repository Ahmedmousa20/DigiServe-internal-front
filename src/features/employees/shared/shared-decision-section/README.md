# Shared Decision Section Component

A reusable, clean Angular component for handling approval/rejection decisions across multiple modules in the application.

## Features

- ✅ **Reusable across modules**: Can be used in Workshop, Informative, or any other module
- ✅ **Clean API**: Input/Output pattern for easy integration
- ✅ **Customizable translations**: Support for different translation prefixes (WORKSHOP_MOD, INFORMATIVE, etc.)
- ✅ **Event emitters**: Cancel, Submit, and Decision Change events
- ✅ **Template management**: Integrated note template dropdown
- ✅ **Bilingual support**: Full Arabic/English support through translation pipe
- ✅ **Standalone component**: No module dependencies

## Component Inputs

```typescript
@Input() isVisible: boolean = true;              // Control visibility of decision section
@Input() requestNumber!: string;                 // Required: Request number for submission
@Input() translationPrefix: string = 'WORKSHOP_MOD'; // Customizable translation key prefix
```

## Component Outputs

```typescript
@Output() onCancel = new EventEmitter<void>();
@Output() onSubmit = new EventEmitter<TakeDecision>();
@Output() onDecisionChange = new EventEmitter<DICISION_ENUM>();
```

## Usage Example

### In Workshop Component

```typescript
import { SharedDecisionSectionComponent } from '@/features/employees/shared/shared-decision-section/shared-decision-section.component';

@Component({
  // ... component metadata
  imports: [
    // ... other imports
    SharedDecisionSectionComponent,
  ],
})
export class LicensingOfficerEditRequestComponent {
  isDecisionSectionVisible = true;
  requestNumber = this.summary?.requestNumber;

  onDecisionCancel() {
    this.isDecisionSectionVisible = false;
  }

  onDecisionSubmit(decision: TakeDecision) {
    console.log('Decision submitted:', decision);
    // Handle post-submission logic
  }

  onDecisionChange(decision: DICISION_ENUM) {
    console.log('Decision changed to:', decision);
  }
}
```

### In HTML Template

```html
<app-shared-decision-section
  [isVisible]="isDecisionSectionVisible"
  [requestNumber]="requestNumber"
  [translationPrefix]="'WORKSHOP_MOD'"
  (onCancel)="onDecisionCancel()"
  (onSubmit)="onDecisionSubmit($event)"
  (onDecisionChange)="onDecisionChange($event)"
>
</app-shared-decision-section>
```

### For Informative Module

```html
<app-shared-decision-section
  [isVisible]="isDecisionSectionVisible"
  [requestNumber]="requestNumber"
  [translationPrefix]="'INFORMATIVE'"
  (onCancel)="onDecisionCancel()"
  (onSubmit)="onDecisionSubmit($event)"
>
</app-shared-decision-section>
```

## Translation Keys

The component uses the following translation key pattern:
`{translationPrefix}.DECISION_{KEY_NAME}`

### Required Translation Keys

For each module/prefix, add these translation keys to `ar.json` and `en.json`:

- `DECISION_SECTION_TITLE` - "اتخاذ القرار" / "Take Decision"
- `DECISION_APPROVE_LABEL` - "موافقة" / "Approve"
- `DECISION_RETURN_LABEL` - "إرجاع للمتقدم" / "Return to Applicant"
- `DECISION_REJECT_LABEL` - "رفض" / "Reject"
- `DECISION_NOTES_TEMPLATES_LABEL` - "نماذج الملاحظات" / "Note Templates"
- `DECISION_NOTES_TEMPLATES_PLACEHOLDER` - "اختر نموذج" / "Select Template"
- `DECISION_ADD_NOTE_BUTTON` - "إضافة ملاحظة" / "Add Note"
- `DECISION_INTERNAL_NOTES_LABEL` - "الملاحظات الداخلية" / "Internal Notes"
- `DECISION_INTERNAL_NOTES_PLACEHOLDER` - "أدخل الملاحظات الداخلية" / "Enter internal notes"
- `DECISION_EXTERNAL_NOTES_LABEL` - "الملاحظات الخارجية" / "External Notes"
- `DECISION_EXTERNAL_NOTES_PLACEHOLDER` - "أدخل الملاحظات الخارجية" / "Enter external notes"
- `DECISION_CANCEL_BUTTON` - "إلغاء" / "Cancel"
- `DECISION_SUBMIT_BUTTON` - "إرسال" / "Submit"

## Data Models

### TakeDecision (Submitted Payload)

```typescript
{
  requestNumber: string;
  decision: DICISION_ENUM; // Approve | ReturnToApplicant | Reject
  upgradeToManager: boolean;
  message: {
    id: 0;
    requestNumber: string;
    internalMessage: string;
    externalMessage: string;
  }
}
```

### DICISION_ENUM Values

- `Approve` - 1
- `ReturnToApplicant` - 2
- `Reject` - 3

## Integration Steps

### 1. Add Component Import

```typescript
import { SharedDecisionSectionComponent } from '@/features/employees/shared/shared-decision-section/shared-decision-section.component';

@Component({
  imports: [
    // ... existing imports
    SharedDecisionSectionComponent,
  ],
})
```

### 2. Add Properties to Component

```typescript
export class YourComponent {
  isDecisionSectionVisible: boolean = true;

  onDecisionCancel() {
    this.isDecisionSectionVisible = false;
  }

  onDecisionSubmit(decision: TakeDecision) {
    // Handle decision submission
  }
}
```

### 3. Add Component to Template

```html
<app-shared-decision-section
  [isVisible]="isDecisionSectionVisible"
  [requestNumber]="yourRequestNumber"
  [translationPrefix]="'YOUR_MODULE_PREFIX'"
  (onCancel)="onDecisionCancel()"
  (onSubmit)="onDecisionSubmit($event)"
>
</app-shared-decision-section>
```

### 4. Add Translation Keys

Add the required translation keys to your module's `ar.json` and `en.json` files.

## Benefits

- 🎯 **Single Responsibility**: Component handles only decision logic
- 🔄 **Reusability**: Use across all modules without duplication
- 🧹 **Clean Code**: Parent component stays focused on business logic
- 📝 **Maintainability**: Update decision logic in one place
- 🌍 **i18n Ready**: Full translation support out of the box
- 🎨 **Consistent UI**: Same styling across all modules

## Notes

- The component auto-loads note templates on initialization
- The service call is made within the component (can be customized via events)
- Uses `ngModel` for two-way binding (FormsModule is already imported)
- Radio buttons use native HTML for better accessibility
