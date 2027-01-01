import React from 'react';
import Actions from '@/app/(with-header)/material-tracing/[serviceId]/_components/actions/Actions.component';
import MaterialRemove from '@/app/(with-header)/material-tracing/[serviceId]/material/[materialId]/_components/remove/MaterialRemove.component';
import { MATERIAL_CHECKOUT_FORM } from '@/components/apps/material-tracing/material/MaterialCheckout.form';
import MaterialImage from '@/components/apps/material-tracing/material/MaterialImage.component';
import MaterialUpdateForm from '@/components/apps/material-tracing/material/MaterialUpdateForm.component';
import MaterialShortCodeConnectForm from '@/components/apps/material-tracing/short-code/material/MaterialShortCodeConnectForm.component';
import MaterialShortCodeDeleteForm from '@/components/apps/material-tracing/short-code/material/MaterialShortCodeDeleteForm.component';
import ShortCodeLinkedCard from '@/components/apps/material-tracing/short-code/ShortCodeLinkedCard.component';
import ResourceTags from '@/components/apps/material-tracing/tag/ResourceTags.component';
import GeneratedForm from '@/components/universals/forms/generated/GeneratedForm.component';
import { DefaultPage } from '@/components/universals/page/DefaultPage.component';
import Section from '@/components/universals/section/Section';
import { manufacturerService } from '@/services/material-tracing/manufacturer.service';
import { materialService } from '@/services/material-tracing/material.service';
import { materialTypeService } from '@/services/material-tracing/material-type.service';
import { ETagResourceType } from '@/services/material-tracing/tag.type';
import { createAutomaticMetadata } from '@/utils/createAutomaticMetadata';
import { datetimeUtils } from '@/utils/datetime.utils';
import { getServiceLocalUrl } from '@/utils/getServiceLocalUrl';

export const generateMetadata = createAutomaticMetadata();

export default async function Home(props: {
  params: Promise<{ materialId: string }>;
}) {
  const params = await props.params;
  const material = await materialService.getMaterial(await params.materialId);
  const materialType = await materialTypeService.getMaterialType(
    material.materialTypeId,
  );
  const manufacturer = await manufacturerService.getManufacturer(
    materialType.manufacturerId,
  );
  const materialTypePath = await getServiceLocalUrl(
    `/material-type/${materialType.id}`,
  );
  const manufacturerPath = await getServiceLocalUrl(
    `/manufacturer/${manufacturer.id}`,
  );
  const shortCodes = await materialService.listShortCodes(
    await params.materialId,
  );
  const hasShortCode = shortCodes.length > 0;

  return (
    <DefaultPage>
      <Section name="Informationen">
        <MaterialUpdateForm
          args={{
            material,
            materialType: {
              name: materialType.name,
              path: materialTypePath,
            },
            manufacturer: {
              name: manufacturer.name,
              path: manufacturerPath,
            },
          }}
        />
        {material.imageRef && (
          <div style={{ marginTop: '1rem' }}>
            <MaterialImage imageRef={material.imageRef} />
          </div>
        )}
      </Section>
      <ResourceTags
        resourceType={ETagResourceType.MATERIAL}
        resourcePath={`/v1/materials/${material.id}`}
        revalidatePath={`/material/${material.id}`}
      />
      <Actions type="material" basePath={`/v1/materials/${material.id}`} />
      <Section name="Material ausbuchen">
        {material.checkoutTime ? (
          <div>
            Das Material wurde bereits am{' '}
            <b>{datetimeUtils.formatDate(material.checkoutTime)}</b> ausgebucht.
          </div>
        ) : (
          <GeneratedForm
            definition={MATERIAL_CHECKOUT_FORM}
            args={{
              materialId: material.id,
            }}
          />
        )}
      </Section>
      {hasShortCode ? (
        <Section name="ShortCode">
          <ShortCodeLinkedCard
            code={shortCodes[0].code}
            label="Verknüpfter ShortCode"
          />

          <MaterialShortCodeDeleteForm
            args={{
              materialId: material.id,
              shortCode: shortCodes[0].code,
            }}
          />
        </Section>
      ) : (
        <Section name="ShortCode verknüpfen">
          <MaterialShortCodeConnectForm
            args={{
              materialId: material.id,
            }}
          />
        </Section>
      )}

      <MaterialRemove
        materialId={material.id}
        homeUrl={await getServiceLocalUrl('/material')}
      />
    </DefaultPage>
  );
}
