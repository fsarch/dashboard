import type { TResourceTag } from '@/services/material-tracing/tag.type';
export type TMaterial = {
  id: string;
  name: string;
  materialTypeId: string;
  imageRef?: string;
  externalId?: string;
  checkoutTime?: string;
  hint?: string;
  archiveTime?: string;
  /** only present when listed with `includeTags` */
  tags?: Array<TResourceTag>;
};
