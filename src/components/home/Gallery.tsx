import Image from 'next/image';
import Link from 'next/link';
import { FiArrowRight } from 'react-icons/fi';

const galleryImages = [
  { src: '/assets/images/cover_img_01.jpg', span: 'row-span-2', alt: 'Safari wildlife 1' },
  { src: '/assets/images/about1.jpg', span: 'row-span-1', alt: 'Yala nature 1' },
  { src: '/assets/images/about2.jpg', span: 'row-span-1', alt: 'Yala nature 2' },
  { src: '/assets/images/cover_img_02.jpg', span: 'row-span-2', alt: 'Safari wildlife 2' },
  { src: '/assets/images/about3.jpg', span: 'row-span-1', alt: 'Yala nature 3' },
  { src: '/assets/images/about4.jpg', span: 'row-span-2', alt: 'Yala nature 4' },
  { src: '/assets/images/about5.jpg', span: 'row-span-1', alt: 'Yala nature 5' },
  { src: '/assets/images/about_cover.jpg', span: 'row-span-1', alt: 'Yala nature 6' },
];

const mobileImages = galleryImages.slice(0, 5);

export default function Gallery() {
  return (
    <section className="bg-gray-900 py-12 md:py-14">
      <div className="container mx-auto px-6 md:px-12 lg:px-16">
        {/* Section Header */}
        <div className="mb-8 md:mb-12 md:flex md:items-center md:justify-between">
          <div className="md:pr-8">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-amber-400 mb-3">
              Gallery
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-3 text-left">
              Captured <span className="text-white">Moments</span>
            </h2>
            <p className="text-gray-400 text-sm md:text-base max-w-2xl">
              Experience the breathtaking beauty of Yala through our lens
            </p>
          </div>

          {/* View Gallery Button - top right */}
          <div className="mt-4 md:mt-0 md:self-center">
            <Link href="/gallery" className="group flex items-center gap-3 bg-amber-500 hover:bg-amber-600 text-white px-5 py-2 rounded-full font-semibold text-sm md:text-base transform transition-transform duration-300 hover:-translate-y-1 hover:scale-105">
              <span>View Gallery</span>
              <FiArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        {/* Desktop Masonry Gallery - 8 images */}
        <div className="hidden md:grid grid-cols-4 auto-rows-[200px] gap-4 mb-10">
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className={`relative group overflow-hidden rounded-lg ${image.span} cursor-pointer transition-transform duration-300 hover:scale-[1.02] hover:z-10`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover transition-all duration-500 group-hover:scale-110"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          ))}
          {/* View more tile to fill the grid bottom-right */}
          <Link href="/gallery" className="relative group overflow-hidden rounded-lg cursor-pointer transition-transform duration-300 hover:scale-[1.02] hover:z-10 flex items-center justify-center bg-white/5 border border-white/10">
            <div className="text-center px-4 py-2">
                <div className="flex items-center justify-center gap-2">
                  <p className="text-amber-400 font-semibold text-lg">View More</p>
                  <FiArrowRight className="w-4 h-4 text-amber-400" />
                </div>
                <p className="text-white text-xs mt-1">See the full gallery</p>
              </div>
          </Link>
        </div>

        {/* Mobile Masonry Gallery - 5 images */}
        <div className="grid md:hidden grid-cols-2 auto-rows-[180px] gap-3 mb-8">
          {mobileImages.map((image, index) => (
            <div
              key={index}
              className={`relative group overflow-hidden rounded-lg ${
                index === 0 || index === 3 ? 'row-span-2' : 'row-span-1'
              } cursor-pointer`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover transition-all duration-500 group-hover:scale-110"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
