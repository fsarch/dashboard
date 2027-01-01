import type React from 'react';
import ResourceTagChips from '@/components/apps/material-tracing/tag/ResourceTagChips.component';
import GeneratedForm from '@/components/universals/forms/generated/GeneratedForm.component';
import Section from '@/components/universals/section/Section';
import { RESOURCE_TAG_ATTACH_FORM } from '@/services/material-tracing/tag.forms';
import { tagService } from '@/services/material-tracing/tag.service';
import type { ETagResourceType } from '@/services/material-tracing/tag.type';

type ResourceTagsProps = {
  resourceType: ETagResourceType;
  /** backend path of the resource, e.g. `/v1/materials/<id>` */
  resourcePath: string;
  /** service-local page path to revalidate after detaching */
  revalidatePath: string;
};

const ResourceTags: React.FunctionComponent<ResourceTagsProps> = async ({
  resourceType,
  resourcePath,
  revalidatePath,
}) => {
  const resourceTags = await tagService.listResourceTags(resourcePath);

  return (
    <Section name="Tags">
      <div style={{ marginBottom: '1rem' }}>
        {resourceTags.length ? (
          <ResourceTagChips
            resourceTags={resourceTags}
            resourcePath={resourcePath}
            revalidatePath={revalidatePath}
          />
        ) : (
          <div>Keine Tags zugewiesen.</div>
        )}
      </div>
      <GeneratedForm
        definition={RESOURCE_TAG_ATTACH_FORM}
        args={{ resourcePath, resourceType }}
      />
    </Section>
  );
};

export default ResourceTags;
