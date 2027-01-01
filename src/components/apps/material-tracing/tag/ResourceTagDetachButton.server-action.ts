'use server';

import { tagService } from '@/services/material-tracing/tag.service';
import { revalidateServicePath } from '@/utils/revalidateServicePath';

export async function detachResourceTag(
  resourcePath: string,
  resourceTagId: string,
  revalidatePath: string,
): Promise<void> {
  await tagService.detachResourceTag(resourcePath, resourceTagId);

  await revalidateServicePath(revalidatePath);
}
