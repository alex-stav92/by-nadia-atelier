import Image from 'next/image';

type Photo = {
  src: string;
  alt: string;
  width?: number;
  height?: number;
};

export function pexels(
  id: string,
  w: number,
  h: number,
  ext: 'jpeg' | 'png' = 'jpeg'
) {
  return `https://images.pexels.com/photos/${id}/pexels-photo-${id}.${ext}?auto=compress&cs=tinysrgb&w=${w}&h=${h}&fit=crop`;
}

export function AtelierImage({
  photo,
  className = '',
  sizes = '100vw',
  priority = false,
}: {
  photo: Photo;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src={photo.src}
      alt={photo.alt}
      width={photo.width ?? 1200}
      height={photo.height ?? 900}
      sizes={sizes}
      priority={priority}
      className={`h-full w-full object-cover ${className}`}
    />
  );
}

export default AtelierImage;
