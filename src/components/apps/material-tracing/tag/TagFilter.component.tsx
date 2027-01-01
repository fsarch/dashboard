'use client';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import type React from 'react';
import { useCallback, useMemo, useState } from 'react';
import Badge from '@/components/universals/badge/badge.component';
import Button from '@/components/universals/forms/Button';
import inputStyles from '@/components/universals/forms/Input.module.scss';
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
 * Tag filter of a list page. Keeps the filter in the repeatable `tags` query
 * parameter (`<tagId>` or `<tagId>:<value>`, AND semantics).
 */
const TagFilter: React.FunctionComponent<TagFilterProps> = ({ tags }) => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [selectedTagId, setSelectedTagId] = useState('');
  const [value, setValue] = useState('');

  const activeEntries = useMemo(
    () => toTagFilterList(searchParams.getAll('tags')),
    [searchParams],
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

  const handleAdd = useCallback(() => {
    if (!selectedTagId) {
      return;
    }

    const entry = buildTagFilterEntry(selectedTagId, value.trim());
    if (!activeEntries.includes(entry)) {
      updateEntries([...activeEntries, entry]);
    }

    setSelectedTagId('');
    setValue('');
  }, [activeEntries, selectedTagId, updateEntries, value]);

  if (!tags.length && !activeEntries.length) {
    return null;
  }

  return (
    <div
      style={{ display: 'grid', gap: '0.5rem', margin: '0.75rem 0' }}
      data-testid="tag-filter"
    >
      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
        <select
          className={inputStyles.root}
          aria-label="Nach Tag filtern"
          value={selectedTagId}
          onChange={(event) => setSelectedTagId(event.target.value)}
        >
          <option value="">Tag wählen...</option>
          {tags.map((tag) => (
            <option key={tag.id} value={tag.id}>
              {tag.name}
            </option>
          ))}
        </select>
        <input
          className={inputStyles.root}
          type="text"
          placeholder="Wert (optional)"
          aria-label="Tag-Wert"
          value={value}
          onChange={(event) => setValue(event.target.value)}
        />
        <Button type="button" onClick={handleAdd} disabled={!selectedTagId}>
          Filter hinzufügen
        </Button>
      </div>
      {activeEntries.length ? (
        <div style={{ display: 'flex', gap: '0.25rem', flexWrap: 'wrap' }}>
          {activeEntries.map((entry) => {
            const { tagId, value: entryValue } = parseTagFilterEntry(entry);
            const name = tags.find((tag) => tag.id === tagId)?.name ?? tagId;

            return (
              <Badge key={entry}>
                {entryValue ? `${name}: ${entryValue}` : name}{' '}
                <button
                  type="button"
                  aria-label={`Filter ${name} entfernen`}
                  onClick={() =>
                    updateEntries(activeEntries.filter((e) => e !== entry))
                  }
                  style={{
                    background: 'none',
                    border: 0,
                    color: 'inherit',
                    cursor: 'pointer',
                  }}
                >
                  ×
                </button>
              </Badge>
            );
          })}
        </div>
      ) : null}
    </div>
  );
};

export default TagFilter;
