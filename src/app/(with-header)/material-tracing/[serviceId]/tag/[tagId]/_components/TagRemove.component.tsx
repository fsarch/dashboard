'use client';

import { useRouter } from 'next/navigation';
import type React from 'react';
import { useCallback } from 'react';
import { removeTag } from '@/app/(with-header)/material-tracing/[serviceId]/tag/[tagId]/_components/TagRemove.server-action';
import { DialogResult } from '@/components/universals/dialog/dialog.enum';
import { useOpenDeleteDialog } from '@/components/universals/dialogs/confirm/useOpenDeleteDialog';
import Button from '@/components/universals/forms/Button';
import Section from '@/components/universals/section/Section';

type TagRemoveProps = {
  tagId: string;
  homeUrl: string;
};

const TagRemove: React.FunctionComponent<TagRemoveProps> = ({
  tagId,
  homeUrl,
}) => {
  const openDeleteDialog = useOpenDeleteDialog();
  const router = useRouter();

  const handleDeleteClick = useCallback(async () => {
    const dialogRes = await openDeleteDialog({
      text: 'Möchtest du diesen Tag wirklich löschen? Er wird dabei auch von allen Ressourcen entfernt, denen er zugewiesen ist.',
    }).result;
    if (dialogRes.status !== DialogResult.SUCCESS) {
      return;
    }

    await removeTag(tagId);

    router.push(homeUrl);
  }, [tagId, homeUrl, openDeleteDialog, router]);

  return (
    <Section name="Danger Zone" color="#FF0000">
      <Button type="button" onClick={handleDeleteClick} color="#BB0000">
        Tag löschen
      </Button>
    </Section>
  );
};

export default TagRemove;
