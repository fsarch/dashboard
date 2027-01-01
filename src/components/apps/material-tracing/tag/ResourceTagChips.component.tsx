'use client';

import { useRouter } from 'next/navigation';
import type React from 'react';
import { useCallback } from 'react';
import { detachResourceTag } from '@/components/apps/material-tracing/tag/ResourceTagDetachButton.server-action';
import TagChip, {
  TagChipList,
} from '@/components/apps/material-tracing/tag/TagChip.component';
import { DialogResult } from '@/components/universals/dialog/dialog.enum';
import { useOpenDeleteDialog } from '@/components/universals/dialogs/confirm/useOpenDeleteDialog';
import type { TResourceTag } from '@/services/material-tracing/tag.type';

type ResourceTagChipsProps = {
  resourceTags: Array<TResourceTag>;
  resourcePath: string;
  /** service-local page path to revalidate after detaching */
  revalidatePath: string;
};

/** The tags of a resource as removable chips. */
const ResourceTagChips: React.FunctionComponent<ResourceTagChipsProps> = ({
  resourceTags,
  resourcePath,
  revalidatePath,
}) => {
  const openDeleteDialog = useOpenDeleteDialog();
  const router = useRouter();

  const handleRemove = useCallback(
    async (resourceTag: TResourceTag) => {
      const result = await openDeleteDialog({
        text: `Möchtest du den Tag "${resourceTag.name}" wirklich entfernen?`,
        successButtonText: 'Entfernen',
      }).result;

      if (result.status !== DialogResult.SUCCESS) {
        return;
      }

      await detachResourceTag(resourcePath, resourceTag.id, revalidatePath);

      router.refresh();
    },
    [resourcePath, revalidatePath, openDeleteDialog, router],
  );

  return (
    <TagChipList>
      {resourceTags.map((resourceTag) => (
        <TagChip
          key={resourceTag.id}
          name={resourceTag.name}
          value={resourceTag.value}
          onRemove={() => handleRemove(resourceTag)}
        />
      ))}
    </TagChipList>
  );
};

export default ResourceTagChips;
