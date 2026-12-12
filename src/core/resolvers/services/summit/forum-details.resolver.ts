import { Forum } from '@/models/features/summit/forum/forum';
import { ForumService } from '@/services/features/summit/forum/forum.service';
import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';

export const forumDetailsResolver: ResolveFn<Forum> = (route) => {
  const forumService = inject(ForumService);
  const requestNumber = route.paramMap.get('requestNumber');
  return forumService.getDetailsByRequestNumber(requestNumber?.toString() ?? '');
};
