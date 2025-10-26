'use client';

import { motion, useInView } from 'framer-motion';
import { FormEvent, useMemo, useRef, useState } from 'react';

interface FormValues {
  name: string;
  email: string;
  phone: string;
  quantity: string;
  notes: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  quantity?: string;
}

const initialValues: FormValues = {
  name: '',
  email: '',
  phone: '',
  quantity: '1',
  notes: ''
};

export default function OrderForm() {
  const ref = useRef<HTMLElement | null>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const disabled = useMemo(() => isSubmitting, [isSubmitting]);

  const validate = (formValues: FormValues) => {
    const validationErrors: FormErrors = {};
    if (!formValues.name.trim()) {
      validationErrors.name = 'Vui lòng nhập họ tên';
    }
    if (!formValues.email.trim()) {
      validationErrors.email = 'Vui lòng nhập email';
    } else if (!/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/.test(formValues.email)) {
      validationErrors.email = 'Email không hợp lệ';
    }
    if (!formValues.phone.trim()) {
      validationErrors.phone = 'Vui lòng nhập số điện thoại';
    } else if (!/^\+?\d{9,15}$/.test(formValues.phone.replace(/\s+/g, ''))) {
      validationErrors.phone = 'Số điện thoại không hợp lệ';
    }
    const quantityNumber = Number(formValues.quantity);
    if (!quantityNumber || quantityNumber < 1) {
      validationErrors.quantity = 'Số lượng phải lớn hơn 0';
    }
    return validationErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const validationErrors = validate(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);
    setIsSubmitted(false);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setValues(initialValues);
    }, 1200);
  };

  return (
    <section id="order" className="bg-white py-20" ref={ref}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Đặt Hàng Ngay Hôm Nay
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Điền thông tin bên dưới và chúng tôi sẽ liên hệ lại trong thời gian sớm nhất.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid lg:grid-cols-2 gap-10 bg-gradient-to-br from-blue-50 via-white to-purple-50 p-10 rounded-3xl shadow-xl"
        >
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold text-gray-900">Thông tin đặt hàng</h3>
            <p className="text-gray-600">
              Chúng tôi cam kết bảo mật thông tin cá nhân của bạn. Đội ngũ tư vấn sẽ liên hệ 
              để xác nhận đơn hàng và hướng dẫn thanh toán trong vòng 24 giờ.
            </p>
            <ul className="space-y-4 text-gray-700">
              <li className="flex items-center gap-3">
                <span className="text-2xl">🚚</span>
                <span>Giao hàng toàn quốc trong 2-5 ngày làm việc</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-2xl">💳</span>
                <span>Thanh toán COD hoặc chuyển khoản linh hoạt</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-2xl">🛡️</span>
                <span>Bảo hành chính hãng 12 tháng</span>
              </li>
            </ul>
          </div>

          <form className="space-y-6" onSubmit={handleSubmit} noValidate>
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label htmlFor="name" className="text-sm font-semibold text-gray-700 uppercase tracking-wide">
                  Họ tên
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  value={values.name}
                  onChange={(event) => setValues((prev) => ({ ...prev, name: event.target.value }))}
                  className={`w-full rounded-xl border px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-400 ${
                    errors.name ? 'border-red-400' : 'border-gray-200'
                  }`}
                  placeholder="Nguyễn Văn A"
                  required
                />
                {errors.name && <span className="text-sm text-red-500">{errors.name}</span>}
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="email" className="text-sm font-semibold text-gray-700 uppercase tracking-wide">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={values.email}
                  onChange={(event) => setValues((prev) => ({ ...prev, email: event.target.value }))}
                  className={`w-full rounded-xl border px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-400 ${
                    errors.email ? 'border-red-400' : 'border-gray-200'
                  }`}
                  placeholder="email@domain.com"
                  required
                />
                {errors.email && <span className="text-sm text-red-500">{errors.email}</span>}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label htmlFor="phone" className="text-sm font-semibold text-gray-700 uppercase tracking-wide">
                  Số điện thoại
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={values.phone}
                  onChange={(event) => setValues((prev) => ({ ...prev, phone: event.target.value }))}
                  className={`w-full rounded-xl border px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-400 ${
                    errors.phone ? 'border-red-400' : 'border-gray-200'
                  }`}
                  placeholder="0901 234 567"
                  required
                />
                {errors.phone && <span className="text-sm text-red-500">{errors.phone}</span>}
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="quantity" className="text-sm font-semibold text-gray-700 uppercase tracking-wide">
                  Số lượng
                </label>
                <input
                  id="quantity"
                  name="quantity"
                  type="number"
                  min="1"
                  value={values.quantity}
                  onChange={(event) => setValues((prev) => ({ ...prev, quantity: event.target.value }))}
                  className={`w-full rounded-xl border px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-400 ${
                    errors.quantity ? 'border-red-400' : 'border-gray-200'
                  }`}
                  required
                />
                {errors.quantity && <span className="text-sm text-red-500">{errors.quantity}</span>}
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="notes" className="text-sm font-semibold text-gray-700 uppercase tracking-wide">
                Ghi chú
              </label>
              <textarea
                id="notes"
                name="notes"
                rows={4}
                value={values.notes}
                onChange={(event) => setValues((prev) => ({ ...prev, notes: event.target.value }))}
                className="w-full rounded-xl border border-gray-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
                placeholder="Ví dụ: Yêu cầu in logo, thời gian nhận hàng mong muốn..."
              />
            </div>

            <motion.button
              type="submit"
              whileHover={{ scale: disabled ? 1 : 1.02 }}
              whileTap={{ scale: disabled ? 1 : 0.98 }}
              className="w-full py-4 px-6 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-lg font-semibold rounded-full shadow-xl focus:outline-none focus:ring-4 focus:ring-blue-200 disabled:opacity-60 disabled:cursor-not-allowed"
              disabled={disabled}
            >
              {isSubmitting ? 'Đang gửi...' : 'Gửi Thông Tin Đặt Hàng'}
            </motion.button>

            {isSubmitted && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-2xl bg-green-100 px-6 py-4 text-green-800"
              >
                🎉 Cảm ơn bạn! Chúng tôi đã nhận được thông tin và sẽ liên hệ lại trong thời gian sớm nhất.
              </motion.div>
            )}
          </form>
        </motion.div>
      </div>
    </section>
  );
}
