'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const pricingPlans = [
  {
    name: 'Cơ Bản',
    price: '299.000',
    originalPrice: '399.000',
    discount: '25%',
    description: 'Phù hợp cho người dùng cá nhân',
    features: [
      '1 cốc giữ nhiệt cao cấp',
      'Dung tích 500ml',
      'Màu sắc tùy chọn',
      'Bảo hành 12 tháng',
      'Miễn phí vận chuyển'
    ],
    popular: false
  },
  {
    name: 'Combo Gia Đình',
    price: '799.000',
    originalPrice: '1.197.000',
    discount: '33%',
    description: 'Tiết kiệm cho cả gia đình',
    features: [
      '3 cốc giữ nhiệt cao cấp',
      'Dung tích 500ml mỗi cốc',
      'Nhiều màu sắc khác nhau',
      'Bảo hành 12 tháng',
      'Miễn phí vận chuyển',
      'Tặng kèm túi đựng cao cấp'
    ],
    popular: true
  },
  {
    name: 'Doanh Nghiệp',
    price: 'Liên hệ',
    originalPrice: null,
    discount: null,
    description: 'Giải pháp cho doanh nghiệp',
    features: [
      'Đặt hàng số lượng lớn',
      'Tùy chỉnh logo công ty',
      'Giá ưu đãi đặc biệt',
      'Bảo hành 24 tháng',
      'Miễn phí vận chuyển',
      'Hỗ trợ chuyên nghiệp'
    ],
    popular: false
  }
];

export default function PricingSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="bg-gradient-to-br from-gray-50 via-white to-purple-50 py-20" ref={ref}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Bảng Giá Ưu Đãi
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Chọn gói phù hợp với nhu cầu của bạn. Tất cả gói đều đi kèm 
            cam kết chất lượng và dịch vụ hậu mãi tốt nhất.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {pricingPlans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className={`relative bg-white rounded-3xl shadow-xl p-8 ${
                plan.popular 
                  ? 'ring-4 ring-blue-500 transform scale-105' 
                  : 'hover:shadow-2xl'
              } transition-all duration-300`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-full text-sm font-bold shadow-lg">
                    Phổ Biến Nhất
                  </span>
                </div>
              )}

              {plan.discount && (
                <div className="absolute top-4 right-4">
                  <span className="bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                    -{plan.discount}
                  </span>
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  {plan.name}
                </h3>
                <p className="text-gray-600 text-sm">
                  {plan.description}
                </p>
              </div>

              <div className="mb-8">
                {plan.originalPrice && (
                  <div className="text-gray-400 line-through text-lg mb-1">
                    {plan.originalPrice}đ
                  </div>
                )}
                <div className="text-5xl font-bold text-gray-900">
                  {plan.price}
                  {plan.originalPrice && <span className="text-lg">đ</span>}
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, fIndex) => (
                  <li key={fIndex} className="flex items-start gap-3">
                    <svg 
                      className="w-6 h-6 text-green-500 flex-shrink-0 mt-0.5" 
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path 
                        strokeLinecap="round" 
                        strokeLinejoin="round" 
                        strokeWidth={2} 
                        d="M5 13l4 4L19 7" 
                      />
                    </svg>
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#order"
                className={`block w-full py-4 px-6 rounded-full font-semibold text-center transition-all duration-300 ${
                  plan.popular
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:shadow-2xl hover:scale-105'
                    : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                }`}
              >
                {plan.price === 'Liên hệ' ? 'Liên Hệ Ngay' : 'Đặt Hàng Ngay'}
              </a>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 text-center bg-gradient-to-r from-blue-100 to-purple-100 rounded-3xl p-8"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            🎁 Khuyến Mãi Đặc Biệt
          </h3>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto">
            Giảm giá <span className="font-bold text-blue-600">25%</span> cho đơn hàng đầu tiên. 
            Miễn phí vận chuyển toàn quốc cho đơn hàng trên <span className="font-bold">500.000đ</span>. 
            Tặng kèm túi đựng cao cấp cho mọi đơn hàng.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
