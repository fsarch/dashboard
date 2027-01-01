import type { TResourceTag } from '@/services/material-tracing/tag.type';
export type TPartType = {
  id: string;
  name: string;
  externalId?: string;
  productId?: string;
  hint?: string;
  archiveTime?: string;
  /** only present when listed with `includeTags` */
  tags?: Array<TResourceTag>;
};
