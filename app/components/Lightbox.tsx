import { useState } from 'react';

interface LightboxProps {
  image: string;
  onClose: () => void;
}

export function Lightbox({ image, onClose }: LightboxProps) {
  if (!image) return null;

  return (
    <div className="lightbox" onClick={onClose}>
      <div className="lightbox-content">
        <img src={image} alt="" />
      </div>
      <button className="close-button" onClick={onClose}>&times;</button>
    </div>
  );
}
