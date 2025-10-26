'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const features = [
  {
    icon: '🌡️',
    title: 'Giữ Nhiệt 12 Giờ',
    description: 'Công nghệ cách nhiệt tiên tiến giữ đồ uống nóng hoặc lạnh trong thời gian dài'
  },
  {
    icon: '♻️',
    title: 'Thân Thiện Môi Trường',
    description: 'Chất liệu inox 304 an toàn, không chứa BPA, có thể tái chế 100%'
  },
  {
    icon: '✨',
    title: 'Thiết Kế Tinh Tế',
    description: 'Kiểu dáng hiện đại, sang trọng, phù hợp mọi phong cách sống'
  },
  {
    icon: '💧',
    title: 'Chống Đổ Hoàn Hảo',
    description: 'Nắp đậy chống rò rỉ 100%, an tâm mang theo bất cứ đâu'
  }
];

const specifications = [
  { label: 'Dung tích', value: '500ml' },
  { label: 'Chất liệu', value: 'Inox 304' },
  { label: 'Kích thước', value: '7cm x 22cm' },
  { label: 'Trọng lượng', value: '350g' },
  { label: 'Màu sắc', value: 'Đen, Trắng, Xanh Navy' },
  { label: 'Bảo hành', value: '12 tháng' }
];

export default function ProductIntro() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="product" className="bg-white py-20" ref={ref}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Sản Phẩm Vượt Trội
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Được chế tác từ chất liệu cao cấp với công nghệ hiện đại, 
            mang đến trải nghiệm tuyệt vời cho người dùng.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-gradient-to-br from-blue-50 to-purple-50 p-8 rounded-2xl hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className="text-5xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="bg-gray-50 rounded-3xl p-8 sm:p-12"
        >
          <h3 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Thông Số Kỹ Thuật
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {specifications.map((spec, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: 0.6 + index * 0.05 }}
                className="flex flex-col"
              >
                <span className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">
                  {spec.label}
                </span>
                <span className="text-xl font-bold text-gray-900">
                  {spec.value}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
