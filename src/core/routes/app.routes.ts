import { TrainingCenterAccountDetailsComponent } from './../../features/employees/pages/emp-linked-account/training-center-account-details/training-center-account-details.component';
import { InternshipRequestDecisionComponent } from '../../features/employees/pages/meeting/internships/new/internship-request-decision/internship-request-decision.component';
import { Routes } from '@angular/router';
import { authGuard } from '@/guards/auth-guard';
import { ROLES_ENUM } from '@/enums/roles-enum';
import { cityResolver } from '@/resolvers/lookups/city.resolver';
import { lookupTypeResolver } from '@/resolvers/lookups/LookupType/Lookup-type.resolver';
import { lookupResolver } from '@/resolvers/lookups/Lookup/lookup.resolver';
import { linkedAccountResolver } from '@/resolvers/linked-accounts/linked-account.resolver';
import { adminLinkedAccountResolver } from '@/resolvers/linked-accounts/admin-linked-account.resolver';
import { roleResolver } from '@/resolvers/Role/role.resolver';

import { externalUserProfileResolver } from '@/resolvers/Login/external-user-profile.resolver';
import { UserRoleResolver } from '@/resolvers/Users/user-role.resolver';
import { internalUserResolver } from '@/resolvers/auth/internal-user.resolver';
import { economicSectionResolver } from '@/resolvers/economic-classification/economic-section.resolver';
import { GroupResolver } from '@/resolvers/Economic/GroupResolver';
import { CategoryResolver } from '@/resolvers/Economic/CategoryResolver';

import { SublookupResolver } from '@/resolvers/lookups/SubLookup/Sublookup.resolver';
import { systemSettingResolver } from '@/resolvers/settings/system-setting.resolver';
import { applicantInboxRequestStatisticsResolver } from '@/resolvers/home/applicant-inbox-request-statistics.resolver';
import { liveEventResolver } from '@/resolvers/live-events/live-event.resolver';
import { NonObjectionResolver } from '@/resolvers/Setting/NonObjection/NonObjection.resolver';
import { linkedAccountExternalUsersResolver } from '@/resolvers/linked-accounts/linked-account-external-users/linked-account-external-users.resolver';
import { linkedAccountCompanyResolver } from '@/resolvers/company/company.resolver';
import { workshopModificationSummaryResolver } from '@/resolvers/services/meetings/workshop-modification-summary.resolver';
import { pendingListResolver } from '@/resolvers/binding-list/pending-list.resolver';
import { workshopDetailsResolver } from '@/resolvers/services/meetings/workshop-details-resolver';
import { employeeCancellationResolver } from '@/resolvers/services/cancellation/employee-cancellation.resolver';
import { informativeDetailsResolver } from '@/resolvers/services/exhibition/informative-details.resolver';
import { requestActionLogResolver } from '@/resolvers/services/request-action-log/request-action-log.resolver';
import { externalAccountDataResolver } from '@/resolvers/accounts/external-account-data.resolver';
import { gatheringDetailsResolver } from '@/resolvers/services/meetings/gathering/new/gathering-details-resolver';
import { commercialDetailsResolver } from '@/resolvers/services/exhibition/commercial-details.resolver';
import { internshipReadModelResolver } from '@/resolvers/services/meetings/internships/new/internship-read-model-resolver';
import { gatheringModificationSummaryResolver } from '@/resolvers/services/meetings/gathering/new/gathering-modification-summary.resolver';
import { InternshipModificationSummaryResolver } from '@/resolvers/services/meetings/internships/modification/internship-modification-summary.resolver';
import { lectureDetailsResolver } from '@/resolvers/services/meetings/lecture-details-resolver';
import { lectureModificationResolver } from '@/resolvers/services/meetings/Lecture/lecture-modification.resolver';
import { CommercialModificationResolver } from '@/resolvers/services/modification/commercial-modification.resolver';
import { consumptiveDetailsResolver } from '@/resolvers/services/exhibition/consumptive-details.resolver';
import { ConsumptiveModificationResolver } from '@/resolvers/services/modification/consumptive-modification.resolver';
import { accompanyingCommercialDetailsResolver } from '@/resolvers/services/summit/accompanying-commercial-details.resolver';
import { AccompanyingCommercialModificationResolver } from '@/resolvers/services/modification/acompanying-commercial-modification.resolver';
import { AccompanyingConsumptiveModificationResolver } from '@/resolvers/services/modification/acompanying-consumptive-modification.resolver';
import { accompanyingConsumptiveDetailsResolver } from '@/resolvers/services/summit/accompanying-consumptive-details.resolver';
import { conferenceDetailsResolver } from '@/resolvers/services/summit/conference-details.resolver';
import { ConferenceModificationResolver } from '@/resolvers/services/modification/conference-modification.resolver';
import { finalOrdersListResolver } from '@/resolvers/binding-list/final-orders-list.resolver';
import { SeminarDetailsResolver } from '@/resolvers/services/summit/seminar-details.resolver';
import { SeminarModificationResolver } from '@/resolvers/services/modification/seminar-modification.resolver';
import { ForumModificationResolver } from '@/resolvers/services/modification/forum-modification.resolver';
import { forumDetailsResolver } from '@/resolvers/services/summit/forum-details.resolver';
import { capabilitiesHeadquartersResolver } from '@/resolvers/linked-accounts/capabilities-headquarters.resolver';
import { PreviewSpeakerByLinkedAccountIdResolver } from '@/resolvers/accounts/sepeakers/preview-speaker-by-linked-account-id.resolver';
import { PreviewGovernmentalByLinkedAccountIdResolver } from '@/resolvers/accounts/governmentals/preview-governmental-by-linked-account-id.resolver';
import { accountDetailsResolver } from '@/resolvers/account-details/account-details.resolver';
import { InformativeModificationResolver } from '@/resolvers/services/modification/informative-modification.resolver';
import { VisaDetailsResolver } from '@/resolvers/visa-details/visa-details.resolver';
import { ProfileDataResolver } from '@/resolvers/accounts/governmentals/profileData.resolver';
import { guestGuard } from '@/guards/guest-guard.guard';
import { authenticatedMatchGuard } from '@/guards/authenticated-match.guard';
import { homeRouteGuard } from '@/guards/home-route.guard';
import {
  extendInvoicesPageGuard,
  extendInvoicesUserGuard,
} from '@/guards/extend-invoices-user.guard';
import {
  updateAccountsDataPageGuard,
  updateAccountsDataUserGuard,
} from '@/guards/update-accounts-data-user.guard';
import { linkedAccountManagementPageGuard } from '@/guards/linked-account-management-page.guard';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'login',
  },
  {
    path: '',
    canActivate: [authGuard],
    canActivateChild: [extendInvoicesUserGuard, updateAccountsDataUserGuard],
    data: { roles: [ROLES_ENUM.ADMINISTRATOR, ROLES_ENUM.EMPLOYEE_LICENSE] },
    loadComponent: () =>
      import('../../shared/layout/main/main-layout/main-layout.component').then(
        (m) => m.MainLayoutComponent
      ),
    children: [
      { path: '', redirectTo: 'home-page-review', pathMatch: 'full' },

      {
        path: 'city',
        canActivate: [authGuard],
        data: { roles: [ROLES_ENUM.ADMINISTRATOR, ROLES_ENUM.EMPLOYEE_LICENSE] },
        resolve: {
          list: cityResolver,
        },
        loadComponent: () =>
          import('../../features/admin/lookups/city/city-list/city-list.component').then(
            (m) => m.CityListComponent
          ),
      },

      {
        path: 'edit-phone',
        loadComponent: () =>
          import('../../shared/edit-phone/edit-phone.component').then((m) => m.EditPhoneComponent),
      },
      {
        path: 'profile',

        loadComponent: () =>
          import('../../features/user/profile/profile.component').then((m) => m.ProfileComponent),
      },
      {
        path: 'contact-us',
        loadComponent: () =>
          import('../../features/user/contact-us/contact-us.component').then(
            (m) => m.ContactUsComponent
          ),
      },
      {
        // Logged-in users get About Us inside the main layout (full header).
        // Guests fall through to the copy under the auth layout below.
        path: 'about-us',
        canMatch: [authenticatedMatchGuard],
        loadComponent: () =>
          import('../../features/user/about-us/about-us.component').then((m) => m.AboutUsComponent),
      },
      {
        // path: 'pending-list',
        path: 'pending-list-container',
        canActivate: [authGuard],
        data: {
          // denyReadOnly: true,
          roles: [
            ROLES_ENUM.ADMINISTRATOR,
            ROLES_ENUM.EMPLOYEE_LICENSE,
            ROLES_ENUM.GENERAL_DIRECTOR_OF_LICENSING,
            ROLES_ENUM.DIRECTOR_OF_LICENSING_DEPARTMENT,
          ],
        },
        resolve: {
          list: pendingListResolver,
        },
        // loadComponent: () =>
        //   import('../../features/employees/pages/orders/pinding-list/pending-list/pending-list.component').then(
        //     (m) => m.PendingListComponent
        //   ),
        loadComponent: () =>
          import('../../features/employees/pages/orders/pending-list-container/pending-list-container.component').then(
            (m) => m.PendingListContainerComponent
          ),
      },
      {
        path: 'decision-list',
        loadComponent: () =>
          import('../../features/employees/pages/orders/pinding-list/decision-list/decision-list.component').then(
            (m) => m.DecisionListComponent
          ),
        resolve: {
          list: requestActionLogResolver,
        },
      },
      {
        path: 'lookup/:id',
        resolve: {
          list: lookupResolver,
        },
        loadComponent: () =>
          import('../../features/admin/lookups/lookup/lookup/lookup-list/lookup-list.component').then(
            (m) => m.LookupListComponent
          ),
      },

      {
        path: 'sub-lookup/:id',
        resolve: {
          list: SublookupResolver,
        },
        loadComponent: () =>
          import('../../features/admin/lookups/Sublookup/Sublookup-list/Sublookup-list.component').then(
            (m) => m.SubLookupListComponent
          ),
      },

      {
        path: 'decision-list/:id',
        loadComponent: () =>
          import('../../features/employees/pages/orders/pinding-list/decision-list/decision-list-details/decision-list-details.component').then(
            (m) => m.DecisionListDetailsComponent
          ),
      },

      /////////////////
      {
        path: 'informative-decision/:requestNumber',
        resolve: {
          list: informativeDetailsResolver,
        },
        loadComponent: () =>
          import('../../features/employees/pages/exhibition/introductory/introductory-preview/informative-decision/informative-decision.component').then(
            (m) => m.InformativeDecisionComponent
          ),
      },

      /////////////////////////

      {
        path: 'workshop-request-decision/:requestNumber',
        resolve: {
          data: workshopDetailsResolver,
        },
        loadComponent: () =>
          import('../../features/employees/pages/meeting/workshop/workshop-request-decision/workshop-request-decision.component').then(
            (m) => m.WorkshopRequestDecisionComponent
          ),
      },
      {
        path: 'gathering-request-decision/:requestNumber',
        resolve: { data: gatheringDetailsResolver },
        loadComponent: () =>
          import('../../features/employees/pages/meeting/gathering/gathering-request-decision/gathering-request-decision.component').then(
            (m) => m.gatheringRequestDecisionComponent
          ),
      },

      {
        path: 'lecture-request-decision/:requestNumber',
        resolve: {
          data: lectureDetailsResolver,
        },
        loadComponent: () =>
          import('../../features/employees/pages/meeting/Lecture/new/lecture-request-decision/lecture-request-decision.component').then(
            (m) => m.LectureRequestDecisionComponent
          ),
      },

      /////////////////////// lecture preview-modification details
      {
        path: 'lecture-licensing-officer-edit-request/:lectureRequestNumber',
        resolve: {
          lecture: lectureModificationResolver,
        },
        loadComponent: () =>
          import('../../features/employees/pages/meeting/Lecture/modification/lecture-modification-request-decision/lecture-modification-request-decision.component').then(
            (m) => m.lectureModificationRequestDecisionComponent
          ),
      },
      ////////////////////

      {
        path: 'workshop-order-details/:id',
        loadComponent: () =>
          import('../../features/employees/pages/meeting/workshop/workshop-order-details/workshop-order-details.component').then(
            (m) => m.WorkshopOrderDetailsComponent
          ),
      },
      {
        path: 'users-roles/:id',
        resolve: {
          list: UserRoleResolver,
        },
        loadComponent: () =>
          import('../../features/admin/Roles/roles/users-roles/users-roles.component').then(
            (m) => m.UsersRolesComponent
          ),
      },
      {
        path: 'categories-list/:id',
        resolve: {
          list: CategoryResolver,
        },
        loadComponent: () =>
          import('../../features/admin/economic-classification/categories-list/categories-list/categories-list.component').then(
            (m) => m.CategoriesListComponent
          ),
      },
      {
        path: 'classification-section',
        resolve: {
          list: economicSectionResolver,
        },
        loadComponent: () =>
          import('../../features/admin/economic-classification/classification-section/classification-section/classification-section.component').then(
            (m) => m.ClassificationSectionComponent
          ),
      },

      {
        path: 'groups-list/:id',
        resolve: {
          list: GroupResolver,
        },
        loadComponent: () =>
          import('../../features/admin/economic-classification/groups-list/groups-list/groups-list.component').then(
            (m) => m.GroupsListComponent
          ),
      },

      {
        path: 'external-users',
        resolve: {
          list: externalUserProfileResolver,
        },
        loadComponent: () =>
          import('../../features/admin/users/external-users/external-users.component').then(
            (m) => m.ExternalUsersComponent
          ),
      },
      {
        path: 'roles',
        resolve: {
          list: roleResolver,
        },
        loadComponent: () =>
          import('../../features/admin/Roles/roles/users/roles.component').then(
            (m) => m.RolesComponent
          ),
      },
      {
        path: 'external-users-linked',
        loadComponent: () =>
          import('../../features/admin/admin-linked-account/external-users-linked/external-users-linked-list/external-users-linked.component').then(
            (m) => m.ExternalUsersLinkrdComponent
          ),
        resolve: {
          paginatedData: linkedAccountExternalUsersResolver,
        },
      },
      {
        // GetProfileData (not the generic GET /linked-accounts/{id}) - it carries data for every entity type
        resolve: {
          data: ProfileDataResolver,
        },
        path: 'external-users-linked-details/:id',
        loadComponent: () =>
          import('../../features/admin/admin-linked-account/external-users-linked/external-users-linked-deails-modal/external-users-linked-deails-modal.component').then(
            (m) => m.ExternalUsersLinkrdDeailsModalComponent
          ),
      },

      {
        path: 'linked-account-management',
        canActivate: [authGuard, linkedAccountManagementPageGuard],
        resolve: {
          list: linkedAccountResolver,
        },

        loadComponent: () =>
          import('../../features/admin/linked-accounts/linked-accounts-managemen/linked-accounts-managemen.component').then(
            (m) => m.LinkedAccountsManagemenComponent
          ),
      },
      {
        resolve: {
          list: finalOrdersListResolver,
        },

        path: 'final-orders',
        loadComponent: () =>
          import('../../features/employees/pages/orders/final-orders/final-orders.component').then(
            (m) => m.FinalOrdersComponent
          ),
      },
      {
        path: 'expired-registration-invoices',
        canActivate: [extendInvoicesPageGuard],
        loadComponent: () =>
          import('../../features/employees/pages/expired-registration-invoices/expired-registration-invoices.component').then(
            (m) => m.ExpiredRegistrationInvoicesComponent
          ),
      },
      {
        path: 'update-account-data',
        // No denyReadOnly: the page guard already requires the update accounts data role, and a
        // user who has it together with read-only must still reach this page
        canActivate: [authGuard, updateAccountsDataPageGuard],
        resolve: {
          list: externalAccountDataResolver,
        },
        loadComponent: () =>
          import('../../features/employees/pages/update-account-data/update-account-data.component').then(
            (m) => m.UpdateAccountDataComponent
          ),
      },
      {
        path: 'account-registration-details/:id',
        resolve: {
          list: linkedAccountCompanyResolver,
        },
        loadComponent: () =>
          import('../../features/admin/linked-accounts/account-registration-details/account-registration-details.component').then(
            (m) => m.AccountRegistrationDetailsComponent
          ),
      },

      {
        path: 'lookup-type',
        //canActivate: [authGuard],
        // data: { roles: [ROLES_ENUM.ADMINISTRATOR] },
        resolve: {
          list: lookupTypeResolver,
        },
        loadComponent: () =>
          import('../../features/admin/lookups/lookup/lookup-type/lookup-type-list/lookup-type-list.component').then(
            (m) => m.LookupTypeListComponent
          ),
      },
      {
        // resolve: {
        //   statistics: applicantInboxRequestStatisticsResolver,
        // },
        path: 'admin-home',
        canActivate: [homeRouteGuard],
        loadComponent: () =>
          import('../../features/home/admin-home/admin-home.component').then(
            (m) => m.AdminHomeComponent
          ),
      },
      {
        path: 'admin-linked-account',
        resolve: {
          list: adminLinkedAccountResolver,
        },
        loadComponent: () =>
          import('../../features/admin/admin-linked-account/admin-linked-account-list/admin-linked-account.component').then(
            (m) => m.AdminLinkedAccountComponent
          ),
      },

      {
        path: 'admin-linked-account-details/:id',
        resolve: {
          data: ProfileDataResolver,
        },
        loadComponent: () =>
          import('../../features/admin/admin-linked-account/admin-linked-account-details/admin-linked-account-details.component').then(
            (m) => m.AdminLinkedAccountDetailsComponent
          ),
      },
      {
        path: 'officer-home',
        canActivate: [homeRouteGuard],
        loadComponent: () =>
          import('../../features/home/officer-home/officer-home.component').then(
            (m) => m.OfficerHomeComponent
          ),
        resolve: {
          statistics: applicantInboxRequestStatisticsResolver,
        },
      },

      {
        path: 'edit-phone',
        loadComponent: () =>
          import('../../shared/edit-phone/edit-phone.component').then((m) => m.EditPhoneComponent),
      },
      {
        path: 'licensing-officer-edit-request',
        loadComponent: () =>
          import('../../features/employees/pages/meeting/workshop/workshop-modification/licensing-officer-edit-request/licensing-officer-edit-request.component').then(
            (m) => m.LicensingOfficerEditRequestComponent
          ),
      },
      {
        path: 'gathering-licensing-officer-edit-request/:requestNumber',
        loadComponent: () =>
          import('../../features/employees/pages/meeting/gathering/gathering-modification/gathering-licensing-officer-edit-request/gathering-licensing-officer-edit-request.component').then(
            (m) => m.GatheringLicensingOfficerEditRequestComponent
          ),
        resolve: {
          list: gatheringModificationSummaryResolver,
        },
      },

      {
        path: 'licensing-officer-edit-request/:requestNumber',
        loadComponent: () =>
          import('../../features/employees/pages/meeting/workshop/workshop-modification/licensing-officer-edit-request/licensing-officer-edit-request.component').then(
            (m) => m.LicensingOfficerEditRequestComponent
          ),
        resolve: {
          list: workshopModificationSummaryResolver,
        },
      },
      //preview with take decision for informative modification

      {
        path: 'informative-modification-request-decision/:requestNumber',
        resolve: {
          data: InformativeModificationResolver,
        },

        loadComponent: () =>
          import('../../features/employees/pages/exhibition/introductory/modification/informative-modification-request-decision/informative-modification-request-decision.component').then(
            (m) => m.InformativeModificationRequestDecisionComponent
          ),
      },
      // internship starts here
      {
        path: 'training-course-edit-request',
        loadComponent: () =>
          import('../../features/employees/pages/meeting/training_course/training-course-preview/training-request-details/training-request-details.component').then(
            (m) => m.TrainingRequestDetailsComponent
          ),
      },
      {
        path: 'internship-request-decision/:requestNumber',
        resolve: {
          data: internshipReadModelResolver,
        },
        loadComponent: () =>
          import('../../features/employees/pages/meeting/internships/new/internship-request-decision/internship-request-decision.component').then(
            (m) => m.InternshipRequestDecisionComponent
          ),
      },
      {
        path: 'internship-modification-request-decision/:requestNumber',
        resolve: {
          data: InternshipModificationSummaryResolver,
        },
        loadComponent: () =>
          import('../../features/employees/pages/meeting/internships/modificaition/internship-modification-request-decision/internship-modification-request-decision.component').then(
            (m) => m.InternshipModificationRequestDecisionComponent
          ),
      },
      // internship end here
      {
        path: 'internal-users',
        loadComponent: () =>
          import('../../features/admin/users/internal-users/internal-users/internal-users.component').then(
            (m) => m.InternalUsersComponent
          ),
        resolve: {
          list: internalUserResolver,
        },
      },
      {
        path: 'system-settings-list',
        loadComponent: () =>
          import('../../features/admin/system-settings/system-settings-list/system-settings-list.component').then(
            (m) => m.SystemSettingsListComponent
          ),
        resolve: {
          list: systemSettingResolver,
        },
      },
      {
        path: 'live-events',
        loadComponent: () =>
          import('../../features/admin/live-events/live-events-list/live-events-list.component').then(
            (m) => m.LiveEventsListComponent
          ),
        resolve: {
          list: liveEventResolver,
        },
      },
      {
        path: 'non-objection-entities',
        resolve: {
          list: NonObjectionResolver,
        },
        loadComponent: () =>
          import('../../features/admin/non-objection-entities/non-objection-entities-list/non-objection-entities-list.component').then(
            (m) => m.NonObjectionEntitiesListComponent
          ),
      },
      {
        path: 'cancle-request/:serviceId/:requestNumber',
        loadComponent: () =>
          import('../../features/employees/pages/Cancellation/cancle-request/cancle-request.component').then(
            (m) => m.CancleRequestComponent
          ),
        resolve: {
          data: employeeCancellationResolver,
        },
      },
      {
        path: 'cancel-request/:serviceId/:requestNumber',
        loadComponent: () =>
          import('../../features/employees/pages/Cancellation/gathering/gathering-cancel-request/gathering-cancel-request.component').then(
            (m) => m.GatheringCancelRequestComponent
          ),
        resolve: { data: employeeCancellationResolver },
      },

      {
        path: 'workshop-request-details/:id',
        resolve: {
          data: workshopDetailsResolver,
        },
        loadComponent: () =>
          import('../../features/employees/pages/meeting/workshop/workshop-request-details/workshop-request-details.component').then(
            (m) => m.WorkshopRequestDetailsComponent
          ),
      },
      {
        path: 'meeting-request-details',
        loadComponent: () =>
          import('../../features/employees/pages/meeting/meeting-preview/meeting-request-details/meeting-request-details.component').then(
            (m) => m.MeetingRequestDetailsComponent
          ),
      },
      {
        path: 'informative-decision',
        loadComponent: () =>
          import('../../features/employees/pages/exhibition/introductory/introductory-preview/informative-decision/informative-decision.component').then(
            (m) => m.InformativeDecisionComponent
          ),
      },
      {
        path: 'introductory-details',
        loadComponent: () =>
          import('../../features/employees/pages/exhibition/introductory/introductory-preview/introductory-details/introductory-details.component').then(
            (m) => m.IntroductoryDetailsComponent
          ),
      },
      {
        path: 'non-profit-decision',
        loadComponent: () =>
          import('../../features/employees/pages/exhibition/non-profit/non-profit-preview/non-profit-decision/non-profit-decision.component').then(
            (m) => m.NonProfitDecisionComponent
          ),
      },
      {
        path: 'non-profit-details',
        loadComponent: () =>
          import('../../features/employees/pages/exhibition/non-profit/non-profit-preview/non-profit-details/non-profit-details.component').then(
            (m) => m.NonProfitDetailsComponent
          ),
      },
      {
        path: 'commercial-request-details',
        loadComponent: () =>
          import('../../features/employees/pages/exhibition/commercial/commercial-preview/commercial-request-details/commercial-request-details.component').then(
            (m) => m.CommercialRequestDetailsComponent
          ),
      },
      {
        path: 'commercial-request-decision/:requestNumber',
        resolve: {
          list: commercialDetailsResolver,
        },
        loadComponent: () =>
          import('../../features/employees/pages/exhibition/commercial/commercial-preview/commercial-request-decision/commercial-request-decision.component').then(
            (m) => m.CommercialRequestDecisionComponent
          ),
      },
      {
        path: 'consumptive-request-decision/:requestNumber',
        data: {
          eventType: 'consumptive',
        },
        resolve: {
          list: consumptiveDetailsResolver,
        },
        loadComponent: () =>
          import('../../features/employees/pages/exhibition/consumptive/consumptive-preview/consumptive-request-decision/consumptive-request-decision.component').then(
            (m) => m.CosumptiveRequestDecisionComponent
          ),
      },
      {
        path: 'consumptive-request-details',
        loadComponent: () =>
          import('../../features/employees/pages/exhibition/consumptive/consumptive-preview/consumptive-request-details/consumptive-request-details.component').then(
            (m) => m.CosumptiveRequestDetailsComponent
          ),
      },
      {
        path: 'companies-registratiom-details',
        loadComponent: () =>
          import('../../features/admin/linked-accounts/companies-registratiom-details/companies-registratiom-details.component').then(
            (m) => m.CompaniesRegistratiomDetailsComponent
          ),
      },
      {
        path: 'governmental-registratiom-details',
        loadComponent: () =>
          import('../../features/admin/linked-accounts/governmental/governmental-registratiom-details/governmental-registratiom-details.component').then(
            (m) => m.GovernmentalRegistratiomDetailsComponent
          ),
      },
      {
        resolve: {
          data: capabilitiesHeadquartersResolver,
        },
        path: 'hosting-venues-registratiom-details/:linkedAccountId',
        loadComponent: () =>
          import('../../features/admin/linked-accounts/hosting-venues-registratiom-details/hosting-venues-registratiom-details.component').then(
            (m) => m.HostingVenuesRegistratiomDetailsComponent
          ),
      },
      {
        path: 'companies-account-details/:linkedAccountId',
        resolve: {
          data: linkedAccountCompanyResolver,
        },
        loadComponent: () =>
          import('../../features/employees/pages/emp-linked-account/companies-account-details/companies-account-details.component').then(
            (m) => m.CompaniesAccountDetailsComponent
          ),
      },
      {
        path: 'professional-scientific-account-details/:linkedAccountId',
        resolve: {
          data: linkedAccountCompanyResolver,
        },
        loadComponent: () =>
          import('../../features/employees/pages/emp-linked-account/professional-scientific-account-details/professional-scientific-account-details.component').then(
            (m) => m.ProfessionalScientificAccountDetailsComponent
          ),
      },
      {
        path: 'charitable-organization-account-details/:linkedAccountId',
        resolve: {
          data: linkedAccountCompanyResolver,
        },
        loadComponent: () =>
          import('../../features/employees/pages/emp-linked-account/charitable-organization-account-details/charitable-organization-account-details.component').then(
            (m) => m.CharitableOrganizationAccountDetailsComponent
          ),
      },
      {
        path: 'training-center-account-details/:linkedAccountId',
        resolve: {
          data: linkedAccountCompanyResolver,
        },
        loadComponent: () =>
          import('../../features/employees/pages/emp-linked-account/training-center-account-details/training-center-account-details.component').then(
            (m) => m.TrainingCenterAccountDetailsComponent
          ),
      },
      {
        path: 'governmental-account-details/:linkedAccountId',
        resolve: {
          data: ProfileDataResolver,
        },
        loadComponent: () =>
          import('../../features/employees/pages/emp-linked-account/governmental-account-details/governmental-account-details.component').then(
            (m) => m.GovernmentalAccountDetailsComponent
          ),
      },
      {
        path: 'hosting-venue-account-details/:linkedAccountId',
        resolve: {
          data: linkedAccountCompanyResolver,
        },
        loadComponent: () =>
          import('../../features/employees/pages/emp-linked-account/hosting-venue-account-details/hosting-venue-account-details.component').then(
            (m) => m.HostingVenueAccountDetailsComponent
          ),
      },
      {
        path: 'speakers-registratiom-details/:linkedAccountId',
        resolve: {
          data: linkedAccountCompanyResolver,
        },
        loadComponent: () =>
          import('../../features/employees/pages/emp-linked-account/speakers-registratiom-details/speakers-registratiom-details.component').then(
            (m) => m.SpeakersRegistratiomDetailsComponent
          ),
      },
      {
        resolve: {
          data: accompanyingConsumptiveDetailsResolver,
        },

        path: 'accompanying-consumptive-request-decision/:requestNumber',
        loadComponent: () =>
          import('../../features/employees/pages/forum/accompanying-consumptive/accompanying-consumptive-decision/accompanying-consumptive-decision.component').then(
            (m) => m.AccompanyingConsumptiveRequestComponent
          ),
      },
      {
        resolve: {
          data: accompanyingCommercialDetailsResolver,
        },

        path: 'accompanying-commercial-request-decision/:requestNumber',
        loadComponent: () =>
          import('../../features/employees/pages/forum/accompanying-commercial/accompanying-commercial-decision/accompanying-commercial-decision.component').then(
            (m) => m.AccompanyingCommercialRequestComponent
          ),
      },
      {
        resolve: {
          data: conferenceDetailsResolver,
        },

        path: 'conference-request/:requestNumber',
        loadComponent: () =>
          import('../../features/employees/pages/forum/conference/conference-request/conference-request.component').then(
            (m) => m.ConferenceRequestComponent
          ),
      },
      {
        resolve: {
          data: forumDetailsResolver,
        },

        path: 'forum-request/:requestNumber',
        loadComponent: () =>
          import('../../features/employees/pages/forum/forum/forum-request/forum-request.component').then(
            (m) => m.ForumRequestComponent
          ),
      },
      {
        path: 'consumptive-forum-request',
        loadComponent: () =>
          import('../../features/employees/pages/forum/consumptive-forum-request/consumptive-forum-request.component').then(
            (m) => m.ConsumptiveForumRequestComponent
          ),
      },
      {
        path: 'forum-request',
        loadComponent: () =>
          import('../../features/employees/pages/forum/forum-request/forum-request.component').then(
            (m) => m.ForumRequestComponent
          ),
      },
      {
        resolve: {
          data: SeminarDetailsResolver,
        },
        path: 'seminar-request-decision/:requestNumber',
        loadComponent: () =>
          import('../../features/employees/pages/forum/seminar/seminar-decision/seminar-decision.component').then(
            (m) => m.SeminarRequestComponent
          ),
      },
      {
        path: 'seminar-modification-request-decision/:requestNumber',
        resolve: {
          data: SeminarModificationResolver,
        },

        loadComponent: () =>
          import('../../features/employees/pages/forum/seminar/seminar-modification/seminar-modification.component').then(
            (m) => m.SeminarModificationComponent
          ),
      },
      {
        path: 'auction-request',
        loadComponent: () =>
          import('../../features/employees/pages/exhibition/auction/auction-request/auction-request.component').then(
            (m) => m.AuctionRequestComponent
          ),
      },
      {
        path: 'awareness-request',
        loadComponent: () =>
          import('../../features/employees/pages/exhibition/awareness/awareness-request/awareness-request.component').then(
            (m) => m.AwarenessRequestComponent
          ),
      },
      {
        path: 'job-fair-request',
        loadComponent: () =>
          import('../../features/employees/pages/exhibition/job/job-fair-request/job-fair-request.component').then(
            (m) => m.JobFairRequestComponent
          ),
      },
      {
        path: 'notifications',
        loadComponent: () =>
          import('../../features/common/notifications/notifications.component').then(
            (m) => m.NotificationsComponent
          ),
      },
      {
        path: 'company-details/:id',
        loadComponent: () =>
          import('../../features/employees/pages/linked-account-details/company-details/company-details.component').then(
            (m) => m.CompanyDetailsComponent
          ),
        resolve: {
          accountData: accountDetailsResolver,
        },
      },
      {
        path: 'governmental-details/:id',
        loadComponent: () =>
          import('../../features/employees/pages/linked-account-details/governmental-details/governmental-details.component').then(
            (m) => m.GovernmentalDetailsComponent
          ),
        resolve: {
          accountData: accountDetailsResolver,
        },
      },
      {
        path: 'speaker-details/:id',
        loadComponent: () =>
          import('../../features/employees/pages/linked-account-details/speaker-details/speaker-details.component').then(
            (m) => m.SpeakerDetailsComponent
          ),
        resolve: {
          accountData: accountDetailsResolver,
        },
      },
      {
        path: 'host-venues-details/:id',
        loadComponent: () =>
          import('../../features/employees/pages/linked-account-details/host-venues-details/host-venues-details.component').then(
            (m) => m.HostVenuesDetailsComponent
          ),
        resolve: {
          accountData: accountDetailsResolver,
        },
      },
      {
        path: 'professional-scientific-details/:id',
        data: {
          accountKey: 'professionalScientificHealthAssociation',
          titleKey: 'ACCOUNTS.PROFESIONAL_ASSOCIATION_ACCOUNT_TITLE',
        },
        loadComponent: () =>
          import('../../features/employees/pages/linked-account-details/organization-account-details/organization-account-details.component').then(
            (m) => m.OrganizationAccountDetailsComponent
          ),
        resolve: {
          accountData: accountDetailsResolver,
          linkedAccount: linkedAccountCompanyResolver,
        },
      },
      {
        path: 'charitable-organization-details/:id',
        data: {
          accountKey: 'charitableOrganization',
          titleKey: 'ACCOUNTS.CHARITABLE_ORGANIZATION_ACCOUNT_TITLE',
        },
        loadComponent: () =>
          import('../../features/employees/pages/linked-account-details/organization-account-details/organization-account-details.component').then(
            (m) => m.OrganizationAccountDetailsComponent
          ),
        resolve: {
          accountData: accountDetailsResolver,
          linkedAccount: linkedAccountCompanyResolver,
        },
      },
      {
        path: 'training-center-details/:id',
        data: {
          accountKey: 'trainingCenter',
          titleKey: 'ACCOUNTS.TRAINING_CENTER_ACOUNT_TITLE',
        },
        loadComponent: () =>
          import('../../features/employees/pages/linked-account-details/organization-account-details/organization-account-details.component').then(
            (m) => m.OrganizationAccountDetailsComponent
          ),
        resolve: {
          accountData: accountDetailsResolver,
          linkedAccount: linkedAccountCompanyResolver,
        },
      },
      {
        path: 'event-location-license-requests',
        loadComponent: () =>
          import('../../features/employees/pages/meeting/shared-meeting-component/event-location-license-requests/event-location-license-requests.component').then(
            (m) => m.EventLocationLicenseRequestsComponent
          ),
      },
      {
        path: 'commercial-modification-request-decision/:requestNumber',
        resolve: {
          data: CommercialModificationResolver,
        },

        loadComponent: () =>
          import('../../features/employees/pages/exhibition/commercial/modification/commercial-modification-request-decision/commercial-modification-request-decision.component').then(
            (m) => m.CommercialModificationRequestDecisionComponent
          ),
      },
      {
        path: 'consumptive-modification-request-decision/:requestNumber',
        resolve: {
          data: ConsumptiveModificationResolver,
        },

        loadComponent: () =>
          import('../../features/employees/pages/exhibition/consumptive/modification/consumptive-modification-request-decision/consumptive-modification-request-decision.component').then(
            (m) => m.ConsumptiveModificationRequestDecisionComponent
          ),
      },
      {
        path: 'accompanying-commercial-modification-request-decision/:requestNumber',
        resolve: {
          data: AccompanyingCommercialModificationResolver,
        },

        loadComponent: () =>
          import('../../features/employees/pages/forum/accompanying-commercial/accompanying-commercial-modification/accompanying-commercial-modification.component').then(
            (m) => m.AccompanyingCommercialModificationComponent
          ),
      },
      {
        path: 'accompanying-consumptive-modification-request-decision/:requestNumber',
        resolve: {
          data: AccompanyingConsumptiveModificationResolver,
        },

        loadComponent: () =>
          import('../../features/employees/pages/forum/accompanying-consumptive/accompanying-consumptive-modification/accompanying-consumptive-modification.component').then(
            (m) => m.AccompanyingConsumptiveModificationComponent
          ),
      },
      {
        path: 'conference-modification-request-decision/:requestNumber',
        resolve: {
          data: ConferenceModificationResolver,
        },

        loadComponent: () =>
          import('../../features/employees/pages/forum/conference/conference-modification/conference-modification.component').then(
            (m) => m.ConferenceModificationComponent
          ),
      },
      {
        path: 'forum-modification-request-decision/:requestNumber',
        resolve: {
          data: ForumModificationResolver,
        },

        loadComponent: () =>
          import('../../features/employees/pages/forum/forum/forum-modification/forum-modification.component').then(
            (m) => m.ForumModificationComponent
          ),
      },
      {
        path: 'accounts-types-privileges',
        loadComponent: () =>
          import('../../features/admin/accounts-types-privileges/accounts-types-privileges-list/accounts-types-privileges-list.component').then(
            (m) => m.AccountsTypesPrivilegesListComponent
          ),
      },
      {
        path: 'visa-list-details/:serviceId/:requestNumber',
        resolve: {
          data: VisaDetailsResolver,
        },
        loadComponent: () =>
          import('../../features/employees/pages/orders/visa-list-details/visa-list-details.component').then(
            (m) => m.VisaListDetailsComponent
          ),
      },
      // {
      //   path: 'pending-list-container',
      //   loadComponent: () =>
      //     import('../../features/employees/pages/orders/pending-list-container/pending-list-container.component').then(
      //       (m) => m.PendingListContainerComponent
      //     ),
      // },
      {
        path: 'exception-log',
        data: { roles: [ROLES_ENUM.ADMINISTRATOR] },
        loadComponent: () =>
          import('../../features/admin/system-settings/exception-log/exception-log.component').then(
            (m) => m.ExceptionLogComponent
          ),
      },
    ],
  },
  {
    path: '',
    loadComponent: () =>
      import('../../shared/layout/auth/auth-layout/auth-layout.component').then(
        (m) => m.AuthLayoutComponent
      ),
    children: [
      {
        path: 'login',
        canActivate: [guestGuard],
        loadComponent: () =>
          import('../../features/auth/login/login.component').then((m) => m.LoginComponent),
      },
      {
        path: 'about-us',
        loadComponent: () =>
          import('../../features/user/about-us/about-us.component').then((m) => m.AboutUsComponent),
      },
    ],
  },

  {
    path: '404',
    loadComponent: () =>
      import('../../shared/not-found/not-found.component').then((m) => m.NotFoundComponent),
  },
  {
    path: '403',
    loadComponent: () =>
      import('../../shared/forbidden/forbidden.component').then((m) => m.ForbiddenComponent),
  },
  {
    path: '401',
    loadComponent: () =>
      import('../../shared/unauthorized/unauthorized.component').then(
        (m) => m.UnauthorizedComponent
      ),
  },
  { path: '**', redirectTo: '404' },
];
