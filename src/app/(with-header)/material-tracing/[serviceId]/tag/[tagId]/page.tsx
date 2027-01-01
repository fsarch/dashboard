import { notFound } from 'next/navigation';
import TagRemove from '@/app/(with-header)/material-tracing/[serviceId]/tag/[tagId]/_components/TagRemove.component';
import GeneratedForm from '@/components/universals/forms/generated/GeneratedForm.component';
import { DefaultPage } from '@/components/universals/page/DefaultPage.component';
import Section from '@/components/universals/section/Section';
import { TAG_UPDATE_FORM } from '@/services/material-tracing/tag.forms';
import { tagService } from '@/services/material-tracing/tag.service';
import { createAutomaticMetadata } from '@/utils/createAutomaticMetadata';
import { getServiceLocalUrl } from '@/utils/getServiceLocalUrl';

export const generateMetadata = createAutomaticMetadata();

export default async function Home({
  params,
}: Readonly<{ params: Promise<{ tagId: string }> }>) {
  const tag = await tagService.getTag((await params).tagId);
  if (!tag?.id) {
    return notFound();
  }

  return (
    <DefaultPage>
      <Section name="Informationen">
        <GeneratedForm definition={TAG_UPDATE_FORM} args={{ tag }} />
      </Section>
      <TagRemove tagId={tag.id} homeUrl={await getServiceLocalUrl('/tag')} />
    </DefaultPage>
  );
}
