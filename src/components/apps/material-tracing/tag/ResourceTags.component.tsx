import type React from 'react';
import ResourceTagDetachButton from '@/components/apps/material-tracing/tag/ResourceTagDetachButton.component';
import GeneratedForm from '@/components/universals/forms/generated/GeneratedForm.component';
import List from '@/components/universals/list/List';
import ListItem from '@/components/universals/list/ListItem';
import ListItemActionList from '@/components/universals/list/ListItemActionList';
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
      {resourceTags.length ? (
        <List>
          {resourceTags.map((resourceTag) => (
            <ListItem
              key={resourceTag.id}
              right={
                <ListItemActionList>
                  <ResourceTagDetachButton
                    resourcePath={resourcePath}
                    resourceTagId={resourceTag.id}
                    revalidatePath={revalidatePath}
                  />
                </ListItemActionList>
              }
            >
              {resourceTag.name}
              {resourceTag.value ? `: ${resourceTag.value}` : ''}
            </ListItem>
          ))}
        </List>
      ) : (
        <div>Keine Tags zugewiesen.</div>
      )}
      <GeneratedForm
        definition={RESOURCE_TAG_ATTACH_FORM}
        args={{ resourcePath, resourceType }}
      />
    </Section>
  );
};

export default ResourceTags;
