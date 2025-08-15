import React from 'react';

interface GalleryProps {
  items: { id: string; src: string; alt: string }[];
  onItemClick: (id: string) => void;
}

const Gallery: React.FC<GalleryProps> = ({ items, onItemClick }) => {
  return (
    <div className="gallery">
      {items.map(item => (
        <img
          key={item.id}
          src={item.src}
          alt={item.alt}
          onClick={() => onItemClick(item.id)}
          className="gallery-item"
        />
      ))}
    </div>
  );
};

export default Gallery;