import Link from 'next/link';
import GeneratedForm from '@/components/universals/forms/generated/GeneratedForm.component';
import SearchInput from '@/components/universals/forms/SearchInput.component';
import List from '@/components/universals/list/List';
import ListItem from '@/components/universals/list/ListItem';
import { DefaultPage } from '@/components/universals/page/DefaultPage.component';
import Section from '@/components/universals/section/Section';
import { TAG_CREATE_FORM } from '@/services/material-tracing/tag.forms';
import { tagService } from '@/services/material-tracing/tag.service';
import { TAG_RESOURCE_TYPE_LABELS } from '@/services/material-tracing/tag.type';
import { createAutomaticMetadata } from '@/utils/createAutomaticMetadata';
import { getServiceLocalUrl } from '@/utils/getServiceLocalUrl';

export const generateMetadata = createAutomaticMetadata();

export default async function Home({
  searchParams,
}: Readonly<{ searchParams: Promise<Record<string, string>> }>) {
  const { search } = await searchParams;

  const tags = await tagService.listTags({ search, skip: 0, take: 1000 });

  return (
    <DefaultPage>
      <Section name="Tag erstellen">
        <GeneratedForm definition={TAG_CREATE_FORM} />
      </Section>
      <Section name="Tags">
        <SearchInput />
        <List>
          {tags.data.map(async (tag) => (
            <Link
              key={tag.id}
              href={await getServiceLocalUrl(`/tag/${tag.id}`)}
            >
              <ListItem
                right={
                  <span>
                    {tag.resourceTypes
                      .map((type) => TAG_RESOURCE_TYPE_LABELS[type] ?? type)
                      .join(', ')}
                  </span>
                }
              >
                {tag.name}
              </ListItem>
            </Link>
          ))}
        </List>
      </Section>
    </DefaultPage>
  );
}
