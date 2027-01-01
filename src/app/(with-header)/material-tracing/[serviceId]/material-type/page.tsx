import { MaterialTypeCreateForm } from '@/components/apps/material-tracing/material-type/MaterialTypeCreateForm.component';
import TagBadges from '@/components/apps/material-tracing/tag/TagBadges.component';
import TagFilter from '@/components/apps/material-tracing/tag/TagFilter.component';
import SearchInput from '@/components/universals/forms/SearchInput.component';
import LinkListItem from '@/components/universals/list/LinkListItem';
import List from '@/components/universals/list/List';
import { DefaultPage } from '@/components/universals/page/DefaultPage.component';
import Section from '@/components/universals/section/Section';
import { manufacturerService } from '@/services/material-tracing/manufacturer.service';
import { materialTypeService } from '@/services/material-tracing/material-type.service';
import { tagService } from '@/services/material-tracing/tag.service';
import { ETagResourceType } from '@/services/material-tracing/tag.type';
import { toTagFilterList } from '@/services/material-tracing/tag.utils';
import { createAutomaticMetadata } from '@/utils/createAutomaticMetadata';
import { getServiceLocalUrl } from '@/utils/getServiceLocalUrl';

export const generateMetadata = createAutomaticMetadata();

export default async function Home({
  searchParams,
}: Readonly<{ searchParams: Promise<Record<string, string>> }>) {
  const params = await searchParams;
  const search = params.search;
  const tags = toTagFilterList(params.tags);
  const filterTags = (
    await tagService.listTags({
      resourceType: ETagResourceType.MATERIAL_TYPE,
      skip: 0,
      take: 1000,
    })
  ).data;

  const manufacturersResult = await manufacturerService.listManufacturers({
    search,
    skip: 0,
    take: 1000,
  });
  const materialTypesResult = await materialTypeService.listMaterialTypes({
    search,
    tags,
    includeTags: true,
    skip: 0,
    take: 1000,
  });

  return (
    <DefaultPage>
      <Section name="MaterialType erstellen">
        <MaterialTypeCreateForm />
      </Section>
      <Section name="Material-Typen">
        <SearchInput />
        <TagFilter tags={filterTags} />
      </Section>
      {manufacturersResult.data
        .filter(
          (manufacturer) =>
            !tags.length ||
            materialTypesResult.data.some(
              (mat) => mat.manufacturerId === manufacturer.id,
            ),
        )
        .map((manufacturer) => (
          <Section name={manufacturer.name} key={manufacturer.id}>
            <List>
              {materialTypesResult.data
                .filter((mat) => mat.manufacturerId === manufacturer.id)
                .map(async (materialType) => (
                  <LinkListItem
                    key={materialType.id}
                    href={
                      await getServiceLocalUrl(
                        `/material-type/${materialType.id}`,
                      )
                    }
                    right={<TagBadges tags={materialType.tags} />}
                  >
                    {materialType.name}
                  </LinkListItem>
                ))}
            </List>
          </Section>
        ))}
    </DefaultPage>
  );
}
