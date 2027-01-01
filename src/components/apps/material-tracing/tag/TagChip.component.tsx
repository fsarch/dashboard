import type React from 'react';
import type { MouseEventHandler } from 'react';
import styles from './TagChip.module.scss';

type TagChipProps = {
  name: string;
  value?: string | null;
  /** renders a remove button (×) when set */
  onRemove?: MouseEventHandler<HTMLButtonElement>;
  removeLabel?: string;
};

/** A tag as a chip: `name` and the optional `value`, optionally removable. */
const TagChip: React.FunctionComponent<TagChipProps> = ({
  name,
  value,
  onRemove,
  removeLabel,
}) => {
  return (
    <span className={styles.root}>
      <span className={styles.name}>{name}</span>
      {value ? <span className={styles.value}>{value}</span> : null}
      {onRemove ? (
        <button
          type="button"
          className={styles.action}
          aria-label={removeLabel ?? `${name} entfernen`}
          onClick={onRemove}
        >
          ×
        </button>
      ) : null}
    </span>
  );
};

export const TagChipList: React.FunctionComponent<React.PropsWithChildren> = ({
  children,
}) => <span className={styles.list}>{children}</span>;

export default TagChip;
