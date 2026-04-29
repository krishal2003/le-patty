'use client';

const galleryImages = [
  {
    src: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=400&fit=crop',
    alt: 'Burger close-up',
    span: 'col-span-1 row-span-1'
  },
  {
    src: 'https://images.unsplash.com/photo-1585238341710-4913d3f76aea?w=400&h=500&fit=crop',
    alt: 'Hands preparing burger',
    span: 'col-span-1 row-span-2'
  },
  {
    src: 'https://images.unsplash.com/photo-1572802419224-7b1aca3a3302?w=400&h=400&fit=crop',
    alt: 'Fries tossing',
    span: 'col-span-1 row-span-1'
  },
  {
    src: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=400&fit=crop',
    alt: 'Burger with fries',
    span: 'col-span-1 row-span-1'
  },
  {
    src: 'https://images.unsplash.com/photo-1555939594-58d7cb561231?w=500&h=400&fit=crop',
    alt: 'People dining',
    span: 'col-span-2 row-span-1'
  },
  {
    src: 'https://images.unsplash.com/photo-1504674900436-f42a6ad1e8d9?w=400&h=400&fit=crop',
    alt: 'Restaurant exterior',
    span: 'col-span-1 row-span-1'
  },
  {
    src: 'https://images.unsplash.com/photo-1561758033-d89a0ad7b038?w=400&h=500&fit=crop',
    alt: 'Premium burger',
    span: 'col-span-1 row-span-2'
  },
  {
    src: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=400&fit=crop',
    alt: 'Burger detail',
    span: 'col-span-1 row-span-1'
  }
];

export function ImageGrid() {
  return (
    <section id="menu" className="w-full py-24 px-4 bg-white border-t-4 border-primary">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-6xl sm:text-7xl font-black text-primary mb-16 tracking-tighter" style={{ letterSpacing: '-0.03em' }}>
          VISUAL FEAST
        </h2>
        
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-[250px] lg:auto-rows-[280px]">
          {galleryImages.map((image, idx) => (
            <div
              key={idx}
              className={`${image.span} overflow-hidden rounded-xl group cursor-pointer border-2 border-primary/20 hover:border-primary transition-colors`}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
