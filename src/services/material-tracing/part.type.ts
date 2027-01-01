import type { TResourceTag } from '@/services/material-tracing/tag.type';
export type TPart = {
  id: string;
  name: string;
  partTypeId: string;
  externalId?: string;
  amount: number;
  hint?: string;
  checkoutTime?: string;
  archiveTime?: string;
  /** only present when listed with `includeTags` */
  tags?: Array<TResourceTag>;
};
