export enum ETagResourceType {
  SHORT_CODE = 'short_code',
  MATERIAL_TYPE = 'material_type',
  MATERIAL = 'material',
  PART_TYPE = 'part_type',
  PART = 'part',
}

export const TAG_RESOURCE_TYPE_LABELS: Record<ETagResourceType, string> = {
  [ETagResourceType.SHORT_CODE]: 'Short-Code',
  [ETagResourceType.MATERIAL_TYPE]: 'Material-Type',
  [ETagResourceType.MATERIAL]: 'Material',
  [ETagResourceType.PART_TYPE]: 'Part-Type',
  [ETagResourceType.PART]: 'Part',
};

export type TTag = {
  id: string;
  name: string;
  resourceTypes: Array<ETagResourceType>;
  creationTime: string;
};

/** A tag as attached to one resource. */
export type TResourceTag = {
  /** id of the assignment (used to detach) */
  id: string;
  tagId: string;
  name: string;
  value: string | null;
};
