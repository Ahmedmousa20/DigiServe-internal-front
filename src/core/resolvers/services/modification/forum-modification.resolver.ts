
import { ForumModificationService } from '@/services/features/summit/forum/forum-modification.service';
import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';

export const ForumModificationResolver: ResolveFn<any> = (route) => {
  const forumModificationService = inject(ForumModificationService);
  const requestNumber = route.paramMap.get('requestNumber');
  return forumModificationService.getForumModificationDetailsByRequestNumber(
    requestNumber?.toString() ?? ''
  );
};
