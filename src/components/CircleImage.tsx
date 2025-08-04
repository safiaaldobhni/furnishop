// src/components/CircleImage.tsx
import React from 'react';
import clsx from 'clsx';

type CircleImageProps = {
  src: string;
  alt: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
};

const sizeClasses: Record<NonNullable<CircleImageProps['size']>, string> = {
  sm: 'w-10 h-10',
  md: 'w-16 h-16',
  lg: 'w-24 h-24',
};

const CircleImage = ({
  src,
  alt,
  size = 'md',
  className = '',
}: CircleImageProps) => {
  return (
    <img
      src={src}
      alt={alt}
      className={clsx('rounded-full object-cover', sizeClasses[size], className)}
    />
  );
};

export default CircleImage;
