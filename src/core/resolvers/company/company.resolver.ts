// import { firstValueFrom } from 'rxjs';
// import { inject } from '@angular/core';
// import { ResolveFn, ActivatedRouteSnapshot } from '@angular/router';
// import { LinkedAccountService } from '@/services/Orders/linked-account.service';
// import { Company } from '@/models/features/orders/linked-account/company/company';

// export const companyResolver: ResolveFn<Company | null> = async (route: ActivatedRouteSnapshot) => {
//   const linkedAccountService = inject(LinkedAccountService);
//   const id = Number(route.paramMap.get('id'));
//   if (!id) return null;


//   const apiResponse: any = await firstValueFrom(linkedAccountService.getById(id));

//   // Safely access company inside the 'data' wrapper
//   const company: Company | null = apiResponse?.data?.company ?? null;

//   return company;
// };
import { ResolveFn, ActivatedRouteSnapshot } from '@angular/router';
import { inject } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { LinkedAccountService } from '@/services/Orders/linked-account.service';
import { userProfile } from '@/models/features/Login/Profile';
import { LinkedAccount } from '@/models/features/orders/linked-account/linked-account ';


export const linkedAccountCompanyResolver: ResolveFn<LinkedAccount | null> = async (
  route: ActivatedRouteSnapshot
) => {
  const linkedAccountService = inject(LinkedAccountService);
  const id = Number(route.paramMap.get('id') ?? route.paramMap.get('linkedAccountId'));
  if (!id) return null;

  const apiResponse: any = await firstValueFrom(linkedAccountService.getById(id));
  // pick the first item from list
  return apiResponse?.data;
};


