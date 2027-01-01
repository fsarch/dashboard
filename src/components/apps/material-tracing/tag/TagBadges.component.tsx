import type React from 'react';
import TagChip, {
  TagChipList,
} from '@/components/apps/material-tracing/tag/TagChip.component';
import type { TResourceTag } from '@/services/material-tracing/tag.type';

type TagBadgesProps = {
  tags?: Array<TResourceTag>;
};

/** The tags of a resource as chips (for list rows). */
const TagBadges: React.FunctionComponent<TagBadgesProps> = ({ tags }) => {
  if (!tags?.length) {
    return null;
  }

  return (
    <TagChipList>
      {tags.map((tag) => (
        <TagChip key={tag.id} name={tag.name} value={tag.value} />
      ))}
    </TagChipList>
  );
};

export default TagBadges;
