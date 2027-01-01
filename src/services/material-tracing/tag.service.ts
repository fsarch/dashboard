import type { TPaginationResult } from '@/services/material-tracing/pagination.type';
import type {
  ETagResourceType,
  TResourceTag,
  TTag,
} from '@/services/material-tracing/tag.type';
import { fetchService } from '@/utils/fetchService';

const listTags = async (options?: {
  skip?: number;
  take?: number;
  search?: string;
  resourceType?: ETagResourceType;
}): Promise<TPaginationResult<TTag>> => {
  const url = new URL('/v1/tags', 'http://localhost');

  if (options?.skip !== undefined) {
    url.searchParams.append('skip', options.skip.toString());
  }

  if (options?.take !== undefined) {
    url.searchParams.append('take', options.take.toString());
  }

  if (options?.search) {
    url.searchParams.append('search', options.search);
  }

  if (options?.resourceType) {
    url.searchParams.append('resourceType', options.resourceType);
  }

  const response = await fetchService(url.pathname + url.search);
  return await response.json();
};

const getTag = async (tagId: string): Promise<TTag> => {
  const response = await fetchService(`/v1/tags/${tagId}`);
  return await response.json();
};

/**
 * @param force also detaches the tag from all resources; without it the
 * backend rejects deleting a tag that is in use (409)
 */
const deleteTag = async (tagId: string, force = false): Promise<void> => {
  const response = await fetchService(
    `/v1/tags/${tagId}${force ? '?force=true' : ''}`,
    { method: 'DELETE' },
  );

  if (!response.ok) {
    throw new Error(`could not remove tag (${response.status})`);
  }
};

/**
 * @param resourcePath backend path of the resource, e.g. `/v1/materials/<id>`
 * (short codes are addressed by code: `/v1/short-codes/<code>`)
 */
const listResourceTags = async (
  resourcePath: string,
): Promise<Array<TResourceTag>> => {
  const response = await fetchService(`${resourcePath}/tags`);
  if (!response.ok) {
    return [];
  }

  return await response.json();
};

const detachResourceTag = async (
  resourcePath: string,
  resourceTagId: string,
): Promise<void> => {
  const response = await fetchService(`${resourcePath}/tags/${resourceTagId}`, {
    method: 'DELETE',
  });

  if (!response.ok) {
    throw new Error(`could not detach tag (${response.status})`);
  }
};

export const tagService = {
  listTags,
  getTag,
  deleteTag,
  listResourceTags,
  detachResourceTag,
};
