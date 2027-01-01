import { loadMaterialsAction } from '@/app/(with-header)/material-tracing/[serviceId]/material/materials.server-action';
import { MaterialCreateForm } from '@/components/apps/material-tracing/material/MaterialCreateForm.component';
import MaterialsList from '@/components/apps/material-tracing/material/MaterialsList.component';
import TagFilter from '@/components/apps/material-tracing/tag/TagFilter.component';
import SearchInput from '@/components/universals/forms/SearchInput.component';
import { DefaultPage } from '@/components/universals/page/DefaultPage.component';
import Section from '@/components/universals/section/Section';
import { materialService } from '@/services/material-tracing/material.service';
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
      resourceType: ETagResourceType.MATERIAL,
      skip: 0,
      take: 1000,
    })
  ).data;

  const materialsResult = await materialService.listMaterials({
    search,
    tags,
    includeTags: true,
    skip: 0,
    take: 25,
  });
  const materialsWithUrls = await Promise.all(
    materialsResult.data.map(async (material) => ({
      ...material,
      url: await getServiceLocalUrl(`/material/${material.id}`),
    })),
  );

  return (
    <DefaultPage>
      <Section name="Material erstellen">
        <MaterialCreateForm />
      </Section>
      <Section name="Materialien">
        <SearchInput />
        <TagFilter tags={filterTags} />
        <MaterialsList
          initialMaterials={materialsWithUrls}
          initialTotalItems={materialsResult.metadata.totalItems}
          fetchMaterials={loadMaterialsAction}
          search={search}
          tags={tags}
        />
      </Section>
    </DefaultPage>
  );
}
