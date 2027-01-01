import type React from 'react';
import Badge from '@/components/universals/badge/badge.component';
import type { TResourceTag } from '@/services/material-tracing/tag.type';

type TagBadgesProps = {
  tags?: Array<TResourceTag>;
};

/** Compact `name: value` badges of the tags of a resource (for list rows). */
const TagBadges: React.FunctionComponent<TagBadgesProps> = ({ tags }) => {
  if (!tags?.length) {
    return null;
  }

  return (
    <span style={{ display: 'inline-flex', gap: '0.25rem', flexWrap: 'wrap' }}>
      {tags.map((tag) => (
        <Badge key={tag.id}>
          {tag.value ? `${tag.name}: ${tag.value}` : tag.name}
        </Badge>
      ))}
    </span>
  );
};

export default TagBadges;
