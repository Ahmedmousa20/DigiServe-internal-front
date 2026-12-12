import { Component, computed, inject } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { TableModule } from 'primeng/table';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { PaginatorModule } from 'primeng/paginator';
import { MatDialog } from '@angular/material/dialog';
import { InputTextModule } from 'primeng/inputtext';
import { FormsModule } from '@angular/forms';
import { TabsModule } from 'primeng/tabs';
import { RatingModule } from 'primeng/rating';
import { BaseListComponent } from '@/abstracts/base-components/base-list/base-list.component';
import { RolesComponent } from '../users/roles.component';
import { UserRoleService } from '@/services/auth/UserRole.service';
import { UserRole } from '@/models/auth/User/UserRole';
import { TranslatePipe } from '@ngx-translate/core';
import { RoleService } from '@/services/auth/Role.sevice';

import { BreedCrumbComponent } from '../../../../../shared/breed-crumb/breed-crumb.component';
import { UserRoleFilter } from '@/models/auth/User/user-role-filter';

@Component({
  selector: 'app-users-roles',
  imports: [
    InputTextModule,
    TableModule,
    CommonModule,
    RouterModule,
    CommonModule,
    PaginatorModule,
    TranslatePipe,
    FormsModule,
    TabsModule,
    FormsModule,
    RatingModule,
    BreedCrumbComponent,
  ],
  templateUrl: './users-roles.component.html',
  styleUrl: './users-roles.component.scss',
})
export class UsersRolesComponent extends BaseListComponent<
  UserRole,
  RolesComponent,
  UserRoleService,
  UserRoleFilter
> {
  //#region   variables
  items: MenuItem[] | undefined;
  dialogSize = {
    width: '100%',
    maxWidth: '1024px',
  };
  date2: Date | undefined;
  userRole!: UserRole[];
  value!: number;
  actions: MenuItem[] | undefined;
  roleId: string = '';
  role: any;
  roleName: any;
  filterModel: UserRoleFilter = new UserRoleFilter();
  //#endregion

  //#region   injects
  dialog = inject(MatDialog);
  router = inject(ActivatedRoute);
  userRoleService = inject(UserRoleService);
  roleService = inject(RoleService);
  //#endregion

  override resetSearch() {
    this.paginationParams.pageNumber = 1;
    this.paginationParams.pageSize = 10;
    this.filterModel = new UserRoleFilter();
    this.filterModel.roleId = this.roleId;
    this.first = 0;
    this.loadListSP().subscribe({
      next: (response) => this.handleLoadListSuccess(response),
      error: this.handleLoadListError,
    });
  }

  override get service(): UserRoleService {
    return this.userRoleService;
  }

  override openDialog(role: UserRole): void {}
  override initListComponent(): void {
    this.roleId = this.router.snapshot.paramMap.get('id')!;
    this.filterModel.roleId = this.roleId;
    this.role = this.roleService.selectedRole;
    this.roleName = this.role()?.name ?? '';
  }
  protected override getBreadcrumbKeys() {
    return [{ labelKey: 'USER_ROLE.USERS_IN_ROLE' }];
  }
  protected override mapModelToExcelRow(model: UserRole): { [key: string]: any } {
    return {
      [this.translateService.instant('Event_Type.Event_Type_Ar')]: model.roleNameAr,
      [this.translateService.instant('Event_Type.Event_Type_En')]: model.roleName,
    };
  }
}
