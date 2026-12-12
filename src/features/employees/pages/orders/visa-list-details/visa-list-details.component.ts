import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AccordionModule } from 'primeng/accordion';
import { PageBreadcrumbComponent } from '@/components/page-breadcrumb/page-breadcrumb.component';
import { TabsModule } from 'primeng/tabs';
import { TableModule } from 'primeng/table';
import { SelectModule } from 'primeng/select';
import { InputTextModule } from 'primeng/inputtext';
import { DatePickerModule } from 'primeng/datepicker';
import { MenuItem } from 'primeng/api';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { VisaDetails } from '@/models/features/visa/visa-details';
import { LatestRequestDecisionsComponent } from "../../exhibition/shared/request-shared/latest-request-decisions/latest-request-decisions.component";
import { DecisionLogTabComponent } from "../../meeting/shared-meeting-component/decision-log-tab/decision-log-tab.component";
import { SharedDecisionSectionComponent } from "@/features/employees/shared/shared-decision-section";
import { PickButtonComponent } from "../../shared-buttons/pick-button/pick-button.component";
import { ExhibitionDecisionAndAgreementComponent } from "../../exhibition/shared/order-data-shared/exhibition-decision-and-agreement/exhibition-decision-and-agreement.component";

@Component({
  selector: 'app-visa-list-details',
  standalone: true,
  imports: [
    CommonModule,
    AccordionModule,
    PageBreadcrumbComponent,
    TabsModule,
    TableModule,
    SelectModule,
    InputTextModule,
    DatePickerModule,
    TranslatePipe,
    LatestRequestDecisionsComponent,
    DecisionLogTabComponent,
    SharedDecisionSectionComponent,
    PickButtonComponent,
    RouterLink,
    ExhibitionDecisionAndAgreementComponent
  ],
  templateUrl: './visa-list-details.component.html',
  styleUrl: './visa-list-details.component.scss'
})
export class VisaListDetailsComponent implements OnInit {
  items: MenuItem[] | undefined;
  tabValue: string = '0';
  visa: VisaDetails | undefined;

  private route = inject(ActivatedRoute);
  private translateService = inject(TranslateService);

  ngOnInit() {
    this.visa = this.route.snapshot.data['data'];
    this.items = [
      { label: this.translateService.instant('COMMON.requestDetails') }
    ];
  }
}
