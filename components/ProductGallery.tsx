'use client';

import { motion, useInView } from 'framer-motion';
import Image from 'next/image';
import { useMemo, useRef, useState } from 'react';

const productImages = [
  {
    src: 'https://images.unsplash.com/photo-1527154429003-37d3769a11d5?auto=format&fit=crop&w=1200&q=80',
    alt: 'Cốc giữ nhiệt màu đen trên nền tối'
  },
  {
    src: 'https://images.unsplash.com/photo-1542992015-4a0b729b1385?auto=format&fit=crop&w=1200&q=80',
    alt: 'Cốc giữ nhiệt trên bàn làm việc'
  },
  {
    src: 'https://images.unsplash.com/photo-1494415859740-21e878dd929d?auto=format&fit=crop&w=1200&q=80',
    alt: 'Cốc cùng laptop và phụ kiện'
  },
  {
    src: 'https://images.unsplash.com/photo-1481391319762-47c1d172ab96?auto=format&fit=crop&w=1200&q=80',
    alt: 'Chi tiết nắp cốc giữ nhiệt'
  }
];

export default function ProductGallery() {
  const ref = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const selectedImage = useMemo(() => productImages[selectedIndex], [selectedIndex]);

  return (
    <section className="bg-gradient-to-b from-white via-blue-50 to-white py-20" ref={ref}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Bộ Sưu Tập Hình Ảnh
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Thưởng thức từng góc nhìn của cốc giữ nhiệt với thiết kế sang trọng, 
            phù hợp cho mọi không gian từ văn phòng đến du lịch.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid lg:grid-cols-12 gap-8 items-start"
        >
          <div className="lg:col-span-8">
            <div className="relative w-full overflow-hidden rounded-3xl shadow-2xl">
              <Image
                src={selectedImage.src}
                alt={selectedImage.alt}
                width={1200}
                height={800}
                sizes="(min-width: 1024px) 66vw, 100vw"
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-black/10 via-transparent to-transparent pointer-events-none" />
            </div>
          </div>

          <div className="lg:col-span-4 space-y-4">
            <h3 className="text-2xl font-semibold text-gray-900">Xem Chi Tiết</h3>
            <p className="text-gray-600">
              Chọn từng hình ảnh để xem thiết kế từ nhiều góc độ với chất lượng cao,
              cảm nhận rõ nét từng đường nét tinh xảo của sản phẩm.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-4">
              {productImages.map((image, index) => {
                const isActive = index === selectedIndex;

                return (
                  <motion.button
                    key={image.src}
                    type="button"
                    onClick={() => setSelectedIndex(index)}
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                    transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                    className={`relative overflow-hidden rounded-2xl shadow-lg focus:outline-none focus:ring-4 focus:ring-blue-200 ${
                      isActive ? 'ring-4 ring-blue-500' : 'ring-2 ring-transparent'
                    }`}
                  >
                    <Image
                      src={image.src}
                      alt={image.alt}
                      width={400}
                      height={400}
                      sizes="(min-width: 1024px) 200px, 40vw"
                      className={`w-full h-full object-cover transition-transform duration-300 ${
                        isActive ? 'scale-105' : 'hover:scale-105'
                      }`}
                    />
                    <div className="absolute inset-0 bg-black/20 opacity-0 hover:opacity-100 transition-opacity" />
                  </motion.button>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
