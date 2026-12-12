/**
 * EXAMPLE: How to refactor the Workshop Component to use SharedDecisionSectionComponent
 *
 * This file demonstrates the changes needed to integrate the new shared decision component
 * into an existing licensing officer edit request component.
 */

// ============================================
// BEFORE: Old Implementation
// ============================================

/*
export class LicensingOfficerEditRequestComponent {
  isDecisionSectionVisible: boolean = true;
  
  selectedDecision: DICISION_ENUM = DICISION_ENUM.Approve;
  upgradeToManager: boolean = false;
  internalMessage: string = '';
  externalMessage: string = '';
  noteTemplates: NoteTemplate[] = [];
  selectedTemplateContent: string | null = null;

  constructor(
    private noteTemplateService: NoteTemplateService,
    private takeDecisionService: TakeDecisionService,
  ) {}

  ngOnInit() {
    this.loadTemplates();
  }

  loadTemplates() {
    this.noteTemplateService.load().subscribe({
      next: (res) => {
        this.noteTemplates = res;
      },
      error: (err) => console.error('Failed to load templates', err),
    });
  }

  onTemplateSelect(content: string) {
    this.internalMessage = content;
  }

  submitDecision() {
    if (!this.summary) return;

    const message: ReplyMessage = {
      id: 0,
      requestNumber: this.summary.requestNumber,
      internalMessage: this.internalMessage,
      externalMessage: this.externalMessage,
    };

    const payload: TakeDecision = {
      requestNumber: this.summary.requestNumber,
      decision: this.selectedDecision,
      upgradeToManager: this.upgradeToManager,
      message,
    };

    this.takeDecisionService.takeDecision(payload).subscribe({
      next: () => {},
      error: (err) => console.error(err),
    });
  }
}
*/

// ============================================
// AFTER: New Implementation with Shared Component
// ============================================

import { Component, inject } from '@angular/core';
import { SharedDecisionSectionComponent } from '@/features/employees/shared/shared-decision-section';
import { TakeDecision } from '@/models/shared/TakeDecision ';
import { DICISION_ENUM } from '@/enums/Decision ';

@Component({
  selector: 'app-licensing-officer-edit-request',
  standalone: true,
  imports: [
    // ... other imports
    SharedDecisionSectionComponent,
  ],
  templateUrl: './licensing-officer-edit-request.component.html',
  styleUrl: './licensing-officer-edit-request.component.scss',
})
export class LicensingOfficerEditRequestComponentRefactored {
  // DI
  private readonly route = inject(ActivatedRoute);

  // UI State - SIMPLIFIED
  isDecisionSectionVisible: boolean = true;
  summary!: WorkshopModificationSummaryReadModel;

  ngOnInit() {
    this.loadSummaryFromResolver();
  }

  private loadSummaryFromResolver() {
    this.summary = this.route.snapshot.data['list'];
  }

  // ✅ CLEANER: All decision logic moved to shared component
  onDecisionCancel() {
    this.isDecisionSectionVisible = false;
  }

  onDecisionSubmit(decision: TakeDecision) {
    console.log('Decision submitted:', decision);
    // Any additional logic specific to workshop (e.g., refresh data, navigate, etc.)
  }

  onDecisionChange(decision: DICISION_ENUM) {
    console.log('Decision changed to:', decision);
    // Optional: Update UI based on selected decision
  }
}

// ============================================
// Template Changes (OLD vs NEW)
// ============================================

/*
// OLD: All decision logic in template
<div class="bg-[var(--bg-soft-gray)] rounded-[8px] mb-6" *ngIf="isDecisionSectionVisible">
  <div class="p-6 border-t-[8px] border-[var(--border-forest)] rounded-lg">
    <h3 class="text-2xl font-bold text-[var(--color-pine)]">
      {{ 'WORKSHOP_MOD.DECISION_SECTION_TITLE' | translate }}
    </h3>
    <div class="mt-4 bg-[var(--bg-white)] p-6 rounded-lg">
      <!-- 100+ lines of radio buttons, textareas, etc. -->
    </div>
  </div>
</div>

<div class="actions flex justify-between items-center">
  <button class="btn gray-btn" (click)="isDecisionSectionVisible = false">
    {{ 'WORKSHOP_MOD.DECISION_CANCEL_BUTTON' | translate }}
  </button>
  <div class="flex justify-end">
    <button class="btn green-btn" (click)="submitDecision()">
      {{ 'WORKSHOP_MOD.DECISION_SUBMIT_BUTTON' | translate }}
    </button>
  </div>
</div>
*/

/*
// NEW: Clean, minimal component usage
<app-shared-decision-section
  [isVisible]="isDecisionSectionVisible"
  [requestNumber]="summary?.requestNumber"
  [translationPrefix]="'WORKSHOP_MOD'"
  (onCancel)="onDecisionCancel()"
  (onSubmit)="onDecisionSubmit($event)"
  (onDecisionChange)="onDecisionChange($event)"
>
</app-shared-decision-section>
*/

// ============================================
// Key Benefits of Refactoring
// ============================================

/*
1. REDUCED CODE COMPLEXITY
   - Component TS: ~50 lines → ~10 lines
   - Component HTML: ~200 lines → ~5 lines
   
2. REUSABILITY
   - Same component used in Workshop, Informative, Exhibition
   - Just change [translationPrefix]
   
3. MAINTAINABILITY
   - Update decision logic in ONE place
   - All modules automatically benefit from fixes
   
4. TESTABILITY
   - Shared component can be unit tested once
   - Parent components only test their business logic
   
5. CLEAN SEPARATION OF CONCERNS
   - Parent: Handles data loading, business logic
   - Shared Component: Handles decision UI and submission
   
6. CONSISTENCY
   - All decision sections look and behave identically
   - Users get familiar, intuitive interface
*/

// ============================================
// Migration Checklist
// ============================================

/*
- [x] Create SharedDecisionSectionComponent
- [ ] Update Workshop Component
  - [ ] Remove decision-related properties
  - [ ] Add component import
  - [ ] Add event handlers
  - [ ] Update template
- [ ] Update Informative Component (same steps)
- [ ] Update Exhibition Component (if needed)
- [ ] Add translation keys for each module
- [ ] Test all decision scenarios
- [ ] Update component documentation
*/
