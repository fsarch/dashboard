'use client';

import clsx from 'clsx';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import type React from 'react';
import { type KeyboardEvent, useCallback, useMemo } from 'react';
import { TagChipList } from '@/components/apps/material-tracing/tag/TagChip.component';
import styles from '@/components/apps/material-tracing/tag/TagChip.module.scss';
import {
  buildTagFilterEntry,
  parseTagFilterEntry,
  toTagFilterList,
} from '@/services/material-tracing/tag.utils';

type TagFilterProps = {
  /** tags that can be filtered by (valid for the listed resource type) */
  tags: Array<{ id: string; name: string }>;
};

/**
 * Tag filter of a list page: every tag is a chip, a click toggles it. An
 * active tag can be narrowed to a value inside its chip. Keeps the filter in
 * the repeatable `tags` query parameter (`<tagId>` or `<tagId>:<value>`, AND
 * semantics).
 */
const TagFilter: React.FunctionComponent<TagFilterProps> = ({ tags }) => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const activeEntries = useMemo(
    () => toTagFilterList(searchParams.getAll('tags')),
    [searchParams],
  );

  const activeByTagId = useMemo(
    () =>
      new Map(
        activeEntries.map((entry) => {
          const { tagId, value } = parseTagFilterEntry(entry);
          return [tagId, { entry, value }] as const;
        }),
      ),
    [activeEntries],
  );

  const updateEntries = useCallback(
    (entries: Array<string>) => {
      const params = new URLSearchParams(searchParams.toString());
      params.delete('tags');
      for (const entry of entries) {
        params.append('tags', entry);
      }

      const queryString = params.toString();
      router.replace(queryString ? `${pathname}?${queryString}` : pathname);
    },
    [pathname, router, searchParams],
  );

  const handleToggle = useCallback(
    (tagId: string) => {
      const active = activeByTagId.get(tagId);
      updateEntries(
        active
          ? activeEntries.filter((entry) => entry !== active.entry)
          : [...activeEntries, buildTagFilterEntry(tagId)],
      );
    },
    [activeByTagId, activeEntries, updateEntries],
  );

  const handleValueCommit = useCallback(
    (tagId: string, rawValue: string) => {
      const active = activeByTagId.get(tagId);
      const value = rawValue.trim();
      if (!active || (active.value ?? '') === value) {
        return;
      }

      updateEntries(
        activeEntries.map((entry) =>
          entry === active.entry ? buildTagFilterEntry(tagId, value) : entry,
        ),
      );
    },
    [activeByTagId, activeEntries, updateEntries],
  );

  const handleValueKeyDown = useCallback(
    (event: KeyboardEvent<HTMLInputElement>, tagId: string) => {
      if (event.key === 'Enter') {
        event.preventDefault();
        handleValueCommit(tagId, event.currentTarget.value);
      }
    },
    [handleValueCommit],
  );

  // active filters of tags that are not in the list (e.g. deleted)
  const unknownActive = activeEntries
    .map((entry) => parseTagFilterEntry(entry).tagId)
    .filter((tagId) => !tags.some((tag) => tag.id === tagId));

  if (!tags.length && !unknownActive.length) {
    return null;
  }

  return (
    <div style={{ margin: '0.75rem 0' }} data-testid="tag-filter">
      <TagChipList>
        {[...tags, ...unknownActive.map((id) => ({ id, name: id }))].map(
          (tag) => {
            const active = activeByTagId.get(tag.id);

            if (!active) {
              return (
                <button
                  key={tag.id}
                  type="button"
                  className={clsx(styles.root, styles.selectable)}
                  aria-pressed={false}
                  onClick={() => handleToggle(tag.id)}
                >
                  <span className={styles.name}>{tag.name}</span>
                </button>
              );
            }

            return (
              <span
                key={tag.id}
                className={clsx(styles.root, styles.active)}
                data-active="true"
              >
                <span className={styles.name}>{tag.name}</span>
                <input
                  key={active.entry}
                  className={styles.valueInput}
                  type="text"
                  placeholder="Wert"
                  aria-label={`Wert für ${tag.name}`}
                  defaultValue={active.value ?? ''}
                  onBlur={(event) =>
                    handleValueCommit(tag.id, event.currentTarget.value)
                  }
                  onKeyDown={(event) => handleValueKeyDown(event, tag.id)}
                />
                <button
                  type="button"
                  className={styles.action}
                  aria-label={`Filter ${tag.name} entfernen`}
                  onClick={() => handleToggle(tag.id)}
                >
                  ×
                </button>
              </span>
            );
          },
        )}
      </TagChipList>
    </div>
  );
};

export default TagFilter;
