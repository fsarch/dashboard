'use client';

import { useRouter } from 'next/navigation';
import type React from 'react';
import { useCallback } from 'react';
import { detachResourceTag } from '@/components/apps/material-tracing/tag/ResourceTagDetachButton.server-action';
import { DialogResult } from '@/components/universals/dialog/dialog.enum';
import { useOpenDeleteDialog } from '@/components/universals/dialogs/confirm/useOpenDeleteDialog';
import ListItemActionIcon from '@/components/universals/list/ListItemActionIcon';

type ResourceTagDetachButtonProps = {
  resourcePath: string;
  resourceTagId: string;
  revalidatePath: string;
};

const ResourceTagDetachButton: React.FunctionComponent<
  ResourceTagDetachButtonProps
> = ({ resourcePath, resourceTagId, revalidatePath }) => {
  const openDeleteDialog = useOpenDeleteDialog();
  const router = useRouter();

  const handleClick = useCallback(async () => {
    const result = await openDeleteDialog({
      text: 'Möchtest du diesen Tag wirklich entfernen?',
      successButtonText: 'Entfernen',
    }).result;

    if (result.status !== DialogResult.SUCCESS) {
      return;
    }

    await detachResourceTag(resourcePath, resourceTagId, revalidatePath);

    router.refresh();
  }, [resourcePath, resourceTagId, revalidatePath, openDeleteDialog, router]);

  return <ListItemActionIcon icon="trash" onClick={handleClick} />;
};

export default ResourceTagDetachButton;
