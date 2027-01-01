import type { TResourceTag } from '@/services/material-tracing/tag.type';
export type TMaterialType = {
  id: string;
  name: string;
  manufacturerId: string;
  hint?: string;
  externalId?: string;
  archiveTime?: string;
  /** only present when listed with `includeTags` */
  tags?: Array<TResourceTag>;
};
