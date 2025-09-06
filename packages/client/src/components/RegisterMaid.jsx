import { useState } from 'react';

const LOCALITIES = [
  'Andheri West',
  'Andheri East',
  'Bandra',
  'Borivali',
  'Dadar',
  'Goregaon',
  'Juhu',
  'Kandivali',
  'Malad',
  'Powai',
  'Vile Parle',
];

export default function RegisterMaid() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    aadharNumber: '',
    pincode: '',
    locality: '',
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const updateField = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim()) nextErrors.name = 'Name is required';
    if (!/^\d{10}$/.test(formData.phone)) nextErrors.phone = 'Enter 10-digit phone number';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) nextErrors.email = 'Valid email required';
    if (!/^\d{12}$/.test(formData.aadharNumber)) nextErrors.aadharNumber = 'Enter 12-digit Aadhar number';
    if (!/^\d{6}$/.test(formData.pincode)) nextErrors.pincode = 'Enter 6-digit pincode';
    if (!formData.locality) nextErrors.locality = 'Select a locality';
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const onSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    // Placeholder submit. Replace with API call when backend ready
    setSubmitted(true);
  };

  return (
    <div className="px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 py-12 sm:py-16 bg-white dark:bg-gray-900">
      <div className="max-w-3xl mx-auto bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 sm:p-8">
        <div className="text-center mb-6 sm:mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 dark:text-white">Register as Maid</h2>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 mt-2">Fill your details and our team will reach out.</p>
        </div>

        {submitted && (
          <div className="mb-6 sm:mb-8 rounded-lg border border-green-500/30 bg-green-50 dark:bg-green-900/20 p-4 text-green-800 dark:text-green-200">
            Thank you for registration. Our team will reach out to you.
          </div>
        )}

        <form onSubmit={onSubmit} className="space-y-4 sm:space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Full Name</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => updateField('name', e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Enter your full name"
            />
            {errors.name && <p className="mt-1 text-sm text-red-500">{errors.name}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Phone Number</label>
            <input
              type="tel"
              inputMode="numeric"
              value={formData.phone}
              onChange={(e) => updateField('phone', e.target.value.replace(/\D/g, '').slice(0, 10))}
              className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="10-digit phone number"
            />
            {errors.phone && <p className="mt-1 text-sm text-red-500">{errors.phone}</p>}
          </div>

          <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Email</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => updateField('email', e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="you@example.com"
              />
              {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Aadhar Number</label>
              <input
                type="tel"
                inputMode="numeric"
                value={formData.aadharNumber}
                onChange={(e) => updateField('aadharNumber', e.target.value.replace(/\D/g, '').slice(0, 12))}
                className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="12-digit number"
              />
              {errors.aadharNumber && <p className="mt-1 text-sm text-red-500">{errors.aadharNumber}</p>}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Pincode</label>
              <input
                type="tel"
                inputMode="numeric"
                value={formData.pincode}
                onChange={(e) => updateField('pincode', e.target.value.replace(/\D/g, '').slice(0, 6))}
                className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="6-digit pincode"
              />
              {errors.pincode && <p className="mt-1 text-sm text-red-500">{errors.pincode}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Locality</label>
              <select
                value={formData.locality}
                onChange={(e) => updateField('locality', e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Select locality</option>
                {LOCALITIES.map((loc) => (
                  <option key={loc} value={loc}>{loc}</option>
                ))}
              </select>
              {errors.locality && <p className="mt-1 text-sm text-red-500">{errors.locality}</p>}
            </div>
          </div>

          <button
            type="submit"
            className="w-full px-8 py-4 bg-gradient-to-r from-green-600 to-emerald-600 text-white font-semibold rounded-lg hover:shadow-xl hover:scale-105 transition-transform"
          >
            Submit Registration
          </button>
        </form>
      </div>
    </div>
  );
}


