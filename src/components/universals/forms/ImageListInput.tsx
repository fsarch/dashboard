'use client';

import { useField } from 'formik';
import type React from 'react';
import { useEffect, useState } from 'react';
import { ImageInput } from '@/components/universals/forms/ImageInput';
import TileListItem from '@/components/universals/tile-list/TileListItem';
import styles from './ImageListInput.module.scss';

type ImageInputProps = {
  name: string;
  disabled?: boolean;
  required?: boolean;
  multiple?: boolean;
  capture?: 'user' | 'environment';
  imageServerUrl: string;
};

export const ImageListInput: React.FunctionComponent<ImageInputProps> = ({
  name,
  disabled,
  required,
  multiple,
  capture,
  imageServerUrl,
}) => {
  const [field, meta, helpers] = useField(name);

  const blob: File | undefined = field.value?.$blob;
  const [blobUrl, setBlobUrl] = useState<string>();

  useEffect(() => {
    if (!blob) {
      setBlobUrl(undefined);
      return;
    }

    const url = URL.createObjectURL(blob);
    setBlobUrl(url);

    return () => URL.revokeObjectURL(url);
  }, [blob]);

  const previewUrl = blobUrl ?? field.value?.imageUrl;
  const hasValue = !!(field.value?.imageUrl || blob);

  return (
    <div className={styles.root}>
      <TileListItem
        name={hasValue ? '' : 'Upload Image'}
        backgroundImage={previewUrl}
        icon={hasValue ? undefined : 'upload'}
      ></TileListItem>
      <ImageInput
        className={styles.input}
        name={`${name}.$blob`}
        disabled={disabled}
        required={required}
        multiple={multiple}
        capture={capture}
        imageServerUrl={imageServerUrl}
      />
    </div>
  );
};
