import { Component, inject, OnInit } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { TableModule } from 'primeng/table';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { PaginatorModule } from 'primeng/paginator';
import { InputTextModule } from 'primeng/inputtext';
import { RoleFilter } from '@/models/auth/Role/role-filter';
import { RoleService } from '@/services/auth/Role.sevice';
import { LoginComponent } from '@/features/auth/login/login.component';
import {
  BaseListComponent,
  FilterEntry,
} from '@/abstracts/base-components/base-list/base-list.component';
import { Role } from '@/models/auth/Role/Role';
import { ViewModeEnum } from '@/enums/view-mode-enum';
import { TranslatePipe } from '@ngx-translate/core';
import { FormsModule } from '@angular/forms';
import { UsersRolesComponent } from '../users-roles/users-roles.component';
import { BreedCrumbComponent } from '../../../../../shared/breed-crumb/breed-crumb.component';
@Component({
  selector: 'app-roles',
  imports: [
    InputTextModule,
    TableModule,
    CommonModule,
    RouterModule,
    CommonModule,
    PaginatorModule,
    TranslatePipe,
    FormsModule,
    BreedCrumbComponent,
  ],
  templateUrl: './roles.component.html',
  styleUrl: './roles.component.scss',
})
export class RolesComponent extends BaseListComponent<
  Role,
  LoginComponent,
  RoleService,
  RoleFilter
> {
  //#region  varibles
  override dialogSize: any;
  items: MenuItem[] | undefined;
  date2: Date | undefined;
  value!: number;
  actions: MenuItem[] | undefined;
  filterModel: RoleFilter = new RoleFilter();

  //#endregion

  //#region inject
  roleService = inject(RoleService);
  router = inject(Router);
  //#endregion

  override get service(): RoleService {
    return this.roleService;
  }

  goToUserRoles(roleId: string, roleName: string) {
    // store role data in signal
    this.roleService.selectedRole.set({ name: roleName });
    this.router.navigate(['/users-roles', roleId]);
  }

  override openDialog(model: Role): void {
    const viewMode = model.id ? ViewModeEnum.EDIT : ViewModeEnum.CREATE;
    this.openBaseDialog(UsersRolesComponent as any, model, viewMode);
  }

  override ngOnInit(): void {
    super.ngOnInit();
    delete this.paginationParams.orderBy;
    delete this.paginationParams.sortDir;
  }

  override initListComponent(): void {}

  protected override getBreadcrumbKeys() {
    return [{ labelKey: 'ROLE.WORK' }];
  }

  addOrEditModel(role?: Role): void {
    this.openDialog(role ?? new Role());
  }
  getCurrentLanguage() {
    return this.langService.getCurrentLanguage();
  }

  protected override mapModelToExcelRow(model: Role): { [key: string]: any } {
    return {
      [this.translateService.instant('Event_Type.ROLE_Ar')]: model.roleNameAr,
      [this.translateService.instant('Event_Type.ROLE_En')]: model.roleName,
    };
  }

  override exportExcel(
    fileName: string = 'data.xlsx',
    isStoredProcedure: boolean = false,
    _isSearchClicked: boolean = false,
    _isFilterSend: boolean = false,
    fixedFilters: Array<FilterEntry<RoleFilter>> = []
  ): void {
    const originalOrderBy = this.paginationParams.orderBy;
    if (this.paginationParams.orderBy === 'CreationDate') {
      delete this.paginationParams.orderBy;
    }

    super.exportExcel(fileName, isStoredProcedure, _isSearchClicked, _isFilterSend, fixedFilters);

    if (originalOrderBy !== undefined) {
      this.paginationParams.orderBy = originalOrderBy;
    }
  }
}
