import { InternalUserProfile } from '@/models/auth/internal-user/internal-user';
import { ModelInterceptorContract } from 'cast-response';

export class InternalUserInterceptor implements ModelInterceptorContract<InternalUserProfile> {
  send(model: Partial<InternalUserProfile>): Partial<InternalUserProfile> {
    // BaseCrudModel.save() routes by `id`, so an id means this is the PUT.
    // UpdateInternalUserProfileModel accepts these fields only - national id, user name,
    // e-mail and phone are fixed once the account exists, so they are not sent back.
    if (model.id) {
      const { fkUserId, fullNameAr, fullNameEn, fkDepartmentId, fkJobId, isActive, rolesToUser } =
        model as InternalUserProfile;
      return {
        fkUserId,
        fullNameAr,
        fullNameEn,
        fkDepartmentId,
        fkJobId,
        isActive,
        rolesToUser,
      } as Partial<InternalUserProfile>;
    }

    // Creating: the POST still needs the full profile.
    delete (model as any)['languageService'];
    delete (model as any)['confirmEmail'];
    delete (model as any)['jobAr'];
    delete (model as any)['jobEn'];
    delete (model as any)['departmentAr'];
    delete (model as any)['departmentEn'];
    // aliases coming back from UserProfile/internal-users, never sent back
    delete (model as any)['jobNameAr'];
    delete (model as any)['jobNameEn'];
    delete (model as any)['departmentNameAr'];
    delete (model as any)['departmentNameEn'];

    return model;
  }
  receive(model: InternalUserProfile): InternalUserProfile {
    const raw = model as unknown as Record<string, any>;

    // UserProfile/internal-users names the lookup labels *NameAr / *NameEn
    model.departmentAr = model.departmentAr ?? raw['departmentNameAr'];
    model.departmentEn = model.departmentEn ?? raw['departmentNameEn'];
    model.jobAr = model.jobAr ?? raw['jobNameAr'];
    model.jobEn = model.jobEn ?? raw['jobNameEn'];

    // roles arrive either as plain ids or as { id } / { Id } objects
    if (Array.isArray(model.rolesToUser)) {
      model.rolesToUser = model.rolesToUser.map((role: any) =>
        typeof role === 'string' ? role : (role?.id ?? role?.Id)
      );
    }

    return model;
  }
}
