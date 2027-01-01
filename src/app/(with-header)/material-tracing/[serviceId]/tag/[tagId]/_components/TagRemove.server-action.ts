'use server';

import { tagService } from '@/services/material-tracing/tag.service';

export async function removeTag(tagId: string): Promise<void> {
  // the confirmation dialog states that the tag is also detached everywhere
  await tagService.deleteTag(tagId, true);
}
