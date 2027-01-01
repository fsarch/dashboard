import type {
  TGeneratedFormDefinition,
  TGeneratedFormInput,
} from '@/components/universals/forms/generated/GeneratedForm.type';
import {
  ETagResourceType,
  TAG_RESOURCE_TYPE_LABELS,
} from '@/services/material-tracing/tag.type';

const RESOURCE_TYPES = Object.values(ETagResourceType);

const RESOURCE_TYPE_INPUTS: Array<TGeneratedFormInput> = RESOURCE_TYPES.map(
  (resourceType) => ({
    id: resourceType,
    $type: 'checkbox',
    variant: 'toggle',
    label: TAG_RESOURCE_TYPE_LABELS[resourceType],
  }),
);

/** JSONata array of the checked resource kinds (a falsy entry is dropped) */
const RESOURCE_TYPES_EXPRESSION = `[${RESOURCE_TYPES.map(
  (resourceType) => `form.${resourceType} ? "${resourceType}"`,
).join(', ')}]`;

export const TAG_CREATE_FORM: TGeneratedFormDefinition = {
  inputs: [
    {
      id: 'name',
      $type: 'text',
      label: 'Name',
    },
    ...RESOURCE_TYPE_INPUTS,
  ],
  initialValues: {
    name: '',
    ...Object.fromEntries(RESOURCE_TYPES.map((type) => [type, false])),
  },
  endpoint: {
    path: '/v1/tags',
    method: 'POST',
    body: {
      $type: 'jsonata',
      value: `{ "name": form.name, "resourceTypes": ${RESOURCE_TYPES_EXPRESSION} }`,
    },
  },
  postEndpointActions: [
    {
      $type: 'redirect',
      url: {
        $type: 'jsonata',
        value: "service.localPath & '/tag/' & response.body.id",
      },
    },
  ],
  buttons: {
    submitButtonText: 'Erstellen',
  },
};

export const TAG_UPDATE_FORM: TGeneratedFormDefinition = {
  inputs: [
    {
      id: 'name',
      $type: 'text',
      label: 'Name',
    },
    ...RESOURCE_TYPE_INPUTS,
  ],
  initialValues: {
    $type: 'jsonata',
    value: `{ "name": args.tag.name, ${RESOURCE_TYPES.map(
      (resourceType) =>
        `"${resourceType}": "${resourceType}" in args.tag.resourceTypes`,
    ).join(', ')} }`,
  },
  endpoint: {
    path: {
      $type: 'jsonata',
      value: "'/v1/tags/' & args.tag.id",
    },
    method: 'PATCH',
    body: {
      $type: 'jsonata',
      value: `{ "name": form.name, "resourceTypes": ${RESOURCE_TYPES_EXPRESSION} }`,
    },
  },
  buttons: {
    submitButtonText: 'Aktualisieren',
  },
};

/**
 * Attaches a tag (with optional value) to a resource.
 * args: `resourcePath` (backend path, e.g. `/v1/materials/<id>`) and
 * `resourceType` (ETagResourceType, restricts the selectable tags).
 */
export const RESOURCE_TAG_ATTACH_FORM: TGeneratedFormDefinition = {
  inputs: [
    {
      id: 'tagId',
      $type: 'select',
      label: 'Tag',
      enableSearch: true,
      data: {
        $type: 'datasource',
        value: 'tags',
      },
    },
    {
      id: 'value',
      $type: 'text',
      label: 'Wert (optional)',
    },
  ],
  initialValues: {
    $type: 'jsonata',
    value:
      '{ "tagId": dataSource.tags[0] ? dataSource.tags[0].value : "", "value": "" }',
  },
  dataSources: {
    tags: {
      $type: 'fetch',
      path: {
        $type: 'jsonata',
        value: "'/v1/tags?take=1000&resourceType=' & args.resourceType",
      },
      method: 'GET',
      transformResponse: {
        $type: 'jsonata',
        value:
          '{ "body": [body.data.{ "id": id, "value": id, "label": name }] }',
      },
    },
  },
  endpoint: {
    path: {
      $type: 'jsonata',
      value: 'args.resourcePath & "/tags"',
    },
    method: 'POST',
    body: {
      $type: 'jsonata',
      value:
        '{ "tagId": form.tagId, "value": $exists(form.value) and form.value != "" ? form.value : null }',
    },
  },
  buttons: {
    submitButtonText: 'Tag hinzufügen',
  },
};
