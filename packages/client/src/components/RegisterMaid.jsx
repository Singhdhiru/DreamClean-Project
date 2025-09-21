// import { useState } from 'react'
// import { Link } from 'react-router-dom'
// import Navbar from './Navbar'

// const LOCALITIES = [
//    'Andheri West',
//    'Andheri East',
//    'Bandra',
//    'Borivali',
//    'Dadar',
//    'Goregaon',
//    'Juhu',
//    'Kandivali',
//    'Malad',
//    'Powai',
//    'Vile Parle',
// ]

// export default function RegisterMaid() {
//    const [formData, setFormData] = useState({
//       name: '',
//       phone: '',
//       email: '',
//       aadharNumber: '',
//       pincode: '',
//       locality: '',
//    })

//    const [errors, setErrors] = useState({})
//    const [submitted, setSubmitted] = useState(false)

//    const updateField = (field, value) => {
//       setFormData((prev) => ({ ...prev, [field]: value }))
//    }

//    const validate = () => {
//       const nextErrors = {}
//       if (!formData.name.trim()) nextErrors.name = 'Name is required'
//       if (!/^\d{10}$/.test(formData.phone))
//          nextErrors.phone = 'Enter 10-digit phone number'
//       if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
//          nextErrors.email = 'Valid email required'
//       if (!/^\d{12}$/.test(formData.aadharNumber))
//          nextErrors.aadharNumber = 'Enter 12-digit Aadhar number'
//       if (!/^\d{6}$/.test(formData.pincode))
//          nextErrors.pincode = 'Enter 6-digit pincode'
//       if (!formData.locality) nextErrors.locality = 'Select a locality'
//       setErrors(nextErrors)
//       return Object.keys(nextErrors).length === 0
//    }

//    const onSubmit = async (e) => {
//       e.preventDefault()
//       if (!validate()) return

//       try {
//          const response = await fetch('http://localhost:3000/api/maids/register', {
//             method: 'POST',
//             headers: {
//                'Content-Type': 'application/json',
//             },
//             body: JSON.stringify(formData),
//          })

//          const data = await response.json()

//          if (!response.ok) {
//             // Handle error response
//             const errorMessage = data.message || 'Registration failed'
//             setErrors((prev) => ({ ...prev, submit: errorMessage }))
//             return
//          }

//          // Success
//          setSubmitted(true)
//          setFormData({
//             name: '',
//             phone: '',
//             email: '',
//             aadharNumber: '',
//             pincode: '',
//             locality: '',
//          })
//          setErrors({})
//       } catch (error) {
//          console.error('Registration error:', error)
//          setErrors((prev) => ({
//             ...prev,
//             submit: 'Network error. Please try again.',
//          }))
//       }
//    }

//    return (
//       <div className="bg-white dark:bg-gray-900">
//          <Navbar />
//          <div className="px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 py-12 sm:py-16">
//             <div className="max-w-3xl mx-auto bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 sm:p-8">
//                <div className="mb-4">
//                   <Link
//                      to="/"
//                      className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 flex items-center"
//                   >
//                      <svg
//                         xmlns="http://www.w3.org/2000/svg"
//                         className="h-5 w-5 mr-1"
//                         viewBox="0 0 20 20"
//                         fill="currentColor"
//                      >
//                         <path
//                            fillRule="evenodd"
//                            d="M9.707 14.707a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 1.414L7.414 9H15a1 1 0 110 2H7.414l2.293 2.293a1 1 0 010 1.414z"
//                            clipRule="evenodd"
//                         />
//                      </svg>
//                      Back to Home
//                   </Link>
//                </div>
//                <div className="text-center mb-6 sm:mb-8">
//                   <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 dark:text-white">
//                      Register as Maid
//                   </h2>
//                   <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 mt-2">
//                      Fill your details and our team will reach out.
//                   </p>
//                </div>

//                {submitted && (
//                   <div className="mb-6 sm:mb-8 rounded-lg border border-green-500/30 bg-green-50 dark:bg-green-900/20 p-4 text-green-800 dark:text-green-200">
//                      Thank you for registration. Our team will reach out to you.
//                   </div>
//                )}

//                <form onSubmit={onSubmit} className="space-y-4 sm:space-y-6">
//                   <div>
//                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
//                         Full Name
//                      </label>
//                      <input
//                         type="text"
//                         value={formData.name}
//                         onChange={(e) => updateField('name', e.target.value)}
//                         className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                         placeholder="Enter your full name"
//                      />
//                      {errors.name && (
//                         <p className="mt-1 text-sm text-red-500">
//                            {errors.name}
//                         </p>
//                      )}
//                   </div>

//                   <div>
//                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
//                         Phone Number
//                      </label>
//                      <input
//                         type="tel"
//                         inputMode="numeric"
//                         value={formData.phone}
//                         onChange={(e) =>
//                            updateField(
//                               'phone',
//                               e.target.value.replace(/\D/g, '').slice(0, 10)
//                            )
//                         }
//                         className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                         placeholder="10-digit phone number"
//                      />
//                      {errors.phone && (
//                         <p className="mt-1 text-sm text-red-500">
//                            {errors.phone}
//                         </p>
//                      )}
//                   </div>

//                   <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
//                      <div>
//                         <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
//                            Email
//                         </label>
//                         <input
//                            type="email"
//                            value={formData.email}
//                            onChange={(e) =>
//                               updateField('email', e.target.value)
//                            }
//                            className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                            placeholder="you@example.com"
//                         />
//                         {errors.email && (
//                            <p className="mt-1 text-sm text-red-500">
//                               {errors.email}
//                            </p>
//                         )}
//                      </div>
//                      <div>
//                         <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
//                            Aadhar Number
//                         </label>
//                         <input
//                            type="tel"
//                            inputMode="numeric"
//                            value={formData.aadharNumber}
//                            onChange={(e) =>
//                               updateField(
//                                  'aadharNumber',
//                                  e.target.value.replace(/\D/g, '').slice(0, 12)
//                               )
//                            }
//                            className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                            placeholder="12-digit number"
//                         />
//                         {errors.aadharNumber && (
//                            <p className="mt-1 text-sm text-red-500">
//                               {errors.aadharNumber}
//                            </p>
//                         )}
//                      </div>
//                   </div>

//                   <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
//                      <div>
//                         <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
//                            Pincode
//                         </label>
//                         <input
//                            type="tel"
//                            inputMode="numeric"
//                            value={formData.pincode}
//                            onChange={(e) =>
//                               updateField(
//                                  'pincode',
//                                  e.target.value.replace(/\D/g, '').slice(0, 6)
//                               )
//                            }
//                            className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                            placeholder="6-digit pincode"
//                         />
//                         {errors.pincode && (
//                            <p className="mt-1 text-sm text-red-500">
//                               {errors.pincode}
//                            </p>
//                         )}
//                      </div>
//                      <div>
//                         <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
//                            Locality
//                         </label>
//                         <select
//                            value={formData.locality}
//                            onChange={(e) =>
//                               updateField('locality', e.target.value)
//                            }
//                            className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                         >
//                            <option value="">Select locality</option>
//                            {LOCALITIES.map((loc) => (
//                               <option key={loc} value={loc}>
//                                  {loc}
//                               </option>
//                            ))}
//                         </select>
//                         {errors.locality && (
//                            <p className="mt-1 text-sm text-red-500">
//                               {errors.locality}
//                            </p>
//                         )}
//                      </div>
//                   </div>

//                   <button
//                      type="submit"
//                      className="w-full px-8 py-4 bg-gradient-to-r from-green-600 to-emerald-600 text-white font-semibold rounded-lg hover:shadow-xl hover:scale-105 transition-transform"
//                   >
//                      Submit Registration
//                   </button>
//                </form>
//             </div>
//          </div>
//       </div>
//    )
// }

import { useState } from 'react'
import { Link } from 'react-router-dom'
import Navbar from './Navbar'
import config from '../config/env.js'
import { LOCALITIES } from '../config/location.js'

// Get services from environment configuration but use full localities list
const AVAILABLE_SERVICES = config.services.availableServices

export default function RegisterMaid() {
   const [formData, setFormData] = useState({
      name: '',
      phone: '',
      email: '',
      aadharNumber: '',
      pincode: '',
      locality: '',
      services: [], // Array to store selected services
   })

   const [errors, setErrors] = useState({})
   const [submitted, setSubmitted] = useState(false)
   const [isSubmitting, setIsSubmitting] = useState(false)

   const updateField = (field, value) => {
      setFormData((prev) => ({ ...prev, [field]: value }))
      // Clear error when user starts typing
      if (errors[field]) {
         setErrors((prev) => ({ ...prev, [field]: '' }))
      }
   }

   const toggleService = (service) => {
      setFormData((prev) => ({
         ...prev,
         services: prev.services.includes(service)
            ? prev.services.filter((s) => s !== service)
            : [...prev.services, service],
      }))
      // Clear services error when user selects a service
      if (errors.services) {
         setErrors((prev) => ({ ...prev, services: '' }))
      }
   }

   const validate = () => {
      const nextErrors = {}
      if (!formData.name.trim()) nextErrors.name = 'Name is required'
      if (!config.validation.phone.test(formData.phone))
         nextErrors.phone = 'Enter 10-digit phone number'
      if (!config.validation.email.test(formData.email))
         nextErrors.email = 'Valid email required'
      if (!config.validation.aadhar.test(formData.aadharNumber))
         nextErrors.aadharNumber = 'Enter 12-digit Aadhar number'
      if (!config.validation.pincode.test(formData.pincode))
         nextErrors.pincode = 'Enter 6-digit pincode'
      if (!formData.locality) nextErrors.locality = 'Select a locality'
      if (formData.services.length === 0)
         nextErrors.services = 'Select at least one service'
      setErrors(nextErrors)
      return Object.keys(nextErrors).length === 0
   }

   const onSubmit = async (e) => {
      e.preventDefault()
      if (!validate()) return

      setIsSubmitting(true)

      try {
         const response = await fetch(
            `${config.api.baseUrl}/api/maids/register`,
            {
               method: 'POST',
               headers: {
                  'Content-Type': 'application/json',
               },
               body: JSON.stringify(formData),
            }
         )

         const data = await response.json()

         if (!response.ok) {
            const errorMessage = data.message || 'Registration failed'
            setErrors((prev) => ({ ...prev, submit: errorMessage }))
            return
         }

         setSubmitted(true)
         setFormData({
            name: '',
            phone: '',
            email: '',
            aadharNumber: '',
            pincode: '',
            locality: '',
            services: [],
         })
         setErrors({})
      } catch (error) {
         console.error('Registration error:', error)
         setErrors((prev) => ({
            ...prev,
            submit: 'Network error. Please try again.',
         }))
      } finally {
         setIsSubmitting(false)
      }
   }

   return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-emerald-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
         <Navbar />

         {/* Floating background elements */}
         <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute top-20 left-10 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse"></div>
            <div className="absolute top-40 right-10 w-72 h-72 bg-emerald-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse delay-1000"></div>
            <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse delay-2000"></div>
         </div>

         <div className="relative px-3 sm:px-4 md:px-6 py-6 sm:py-8 md:py-12">
            <div className="max-w-2xl mx-auto">
               {/* Reduced from max-w-4xl */}
               {/* Back button */}
               <div className="mb-4 sm:mb-6">
                  {/* Reduced margin */}
                  <Link
                     to="/"
                     className="group inline-flex items-center px-4 py-2 text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 transition-all duration-300 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-full"
                  >
                     <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5 mr-2 transform group-hover:-translate-x-1 transition-transform duration-300"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                     >
                        <path
                           fillRule="evenodd"
                           d="M9.707 14.707a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 1.414L7.414 9H15a1 1 0 110 2H7.414l2.293 2.293a1 1 0 010 1.414z"
                           clipRule="evenodd"
                        />
                     </svg>
                     Back to Home
                  </Link>
               </div>

               {/* Main card */}
               <div className="bg-white/80 backdrop-blur-sm dark:bg-gray-800/80 rounded-2xl shadow-2xl border border-white/20 dark:border-gray-700/20 p-3 sm:p-5 md:p-6">
                  {/* Reduced padding */}
                  {/* Header */}
                  <div className="text-center mb-3 sm:mb-5">
                     {/* Reduced margin */}
                     <div className="inline-flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-r from-blue-600 to-emerald-600 rounded-full mb-2 sm:mb-3 shadow-lg">
                        {/* Smaller icon */}
                        <svg
                           className="w-5 h-5 sm:w-6 sm:h-6 text-white"
                           fill="none"
                           stroke="currentColor"
                           viewBox="0 0 24 24"
                        >
                           {/* Smaller SVG */}
                           <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                              d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                           />
                        </svg>
                     </div>
                     <h1 className="text-lg sm:text-xl md:text-2xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent mb-1 sm:mb-2">
                        {/* Smaller title */}
                        Join Our Team
                     </h1>
                     <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 mx-auto leading-relaxed px-2">
                        {/* Smaller description */}
                        Start your journey with us. Fill in your details and our
                        team will reach out to discuss exciting opportunities.
                     </p>
                  </div>

                  {/* Success Message */}
                  {submitted && (
                     <div className="mb-10 relative">
                        <div className="rounded-2xl border-2 border-green-200 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/30 dark:to-emerald-900/30 p-6 shadow-lg">
                           <div className="flex items-center">
                              <div className="flex-shrink-0">
                                 <svg
                                    className="h-8 w-8 text-green-600"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                 >
                                    <path
                                       strokeLinecap="round"
                                       strokeLinejoin="round"
                                       strokeWidth="2"
                                       d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                                    />
                                 </svg>
                              </div>
                              <div className="ml-4">
                                 <h3 className="text-lg font-bold text-green-800 dark:text-green-200">
                                    Registration complete — please wait for team
                                    response.
                                 </h3>
                                 <p className="text-green-700 dark:text-green-300">
                                    Thanks for registering. Our team will reach
                                    out shortly.
                                 </p>
                              </div>
                           </div>
                        </div>
                     </div>
                  )}

                  {/* Error Message */}
                  {errors.submit && (
                     <div className="mb-8 rounded-2xl border-2 border-red-200 bg-gradient-to-r from-red-50 to-pink-50 dark:from-red-900/30 dark:to-pink-900/30 p-4 shadow-lg">
                        <div className="flex items-center">
                           <svg
                              className="h-6 w-6 text-red-600 mr-3"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                           >
                              <path
                                 strokeLinecap="round"
                                 strokeLinejoin="round"
                                 strokeWidth="2"
                                 d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                              />
                           </svg>
                           <p className="text-red-800 dark:text-red-200 font-medium">
                              {errors.submit}
                           </p>
                        </div>
                     </div>
                  )}

                  {/* Form */}
                  <form
                     onSubmit={onSubmit}
                     className="space-y-2.5 sm:space-y-3.5 md:space-y-4"
                  >
                     {/* Reduced spacing */}
                     {/* Full Name */}
                     <div className="group">
                        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 group-focus-within:text-blue-600 transition-colors">
                           {/* Reduced margin */}
                           Full Name
                        </label>
                        <div className="relative">
                           <input
                              type="text"
                              value={formData.name}
                              onChange={(e) =>
                                 updateField('name', e.target.value)
                              }
                              className={`w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base border-2 rounded-lg sm:rounded-xl transition-all duration-300 bg-white/50 dark:bg-gray-700/50 backdrop-blur-sm
                                 ${
                                    errors.name
                                       ? 'border-red-300 focus:border-red-500 focus:ring-red-200'
                                       : 'border-gray-200 dark:border-gray-600 focus:border-blue-500 focus:ring-blue-200 hover:border-gray-300'
                                 } 
                                 dark:text-white focus:ring-4 focus:outline-none shadow-sm hover:shadow-md`}
                              placeholder="Enter your full name"
                           />
                           <div className="absolute inset-y-0 right-0 pr-4 flex items-center">
                              <svg
                                 className="h-5 w-5 text-gray-400"
                                 fill="none"
                                 stroke="currentColor"
                                 viewBox="0 0 24 24"
                              >
                                 <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                                 />
                              </svg>
                           </div>
                        </div>
                        {errors.name && (
                           <p className="mt-2 text-sm text-red-600 dark:text-red-400 flex items-center">
                              <svg
                                 className="h-4 w-4 mr-1"
                                 fill="none"
                                 stroke="currentColor"
                                 viewBox="0 0 24 24"
                              >
                                 <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                                 />
                              </svg>
                              {errors.name}
                           </p>
                        )}
                     </div>

                     {/* Phone Number */}
                     <div className="group">
                        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 group-focus-within:text-blue-600 transition-colors">
                           {/* Reduced margin */}
                           Phone Number
                        </label>
                        <div className="relative">
                           <input
                              type="tel"
                              inputMode="numeric"
                              value={formData.phone}
                              onChange={(e) =>
                                 updateField(
                                    'phone',
                                    e.target.value
                                       .replace(/\D/g, '')
                                       .slice(0, 10)
                                 )
                              }
                              className={`w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base border-2 rounded-lg sm:rounded-xl transition-all duration-300 bg-white/50 dark:bg-gray-700/50 backdrop-blur-sm
                                 ${
                                    errors.phone
                                       ? 'border-red-300 focus:border-red-500 focus:ring-red-200'
                                       : 'border-gray-200 dark:border-gray-600 focus:border-blue-500 focus:ring-blue-200 hover:border-gray-300'
                                 } 
                                 dark:text-white focus:ring-4 focus:outline-none shadow-sm hover:shadow-md`}
                              placeholder="10-digit phone number"
                           />
                           <div className="absolute inset-y-0 right-0 pr-4 flex items-center">
                              <svg
                                 className="h-5 w-5 text-gray-400"
                                 fill="none"
                                 stroke="currentColor"
                                 viewBox="0 0 24 24"
                              >
                                 <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                                 />
                              </svg>
                           </div>
                        </div>
                        {errors.phone && (
                           <p className="mt-2 text-sm text-red-600 dark:text-red-400 flex items-center">
                              <svg
                                 className="h-4 w-4 mr-1"
                                 fill="none"
                                 stroke="currentColor"
                                 viewBox="0 0 24 24"
                              >
                                 <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                                 />
                              </svg>
                              {errors.phone}
                           </p>
                        )}
                     </div>

                     {/* Email & Aadhar Row */}
                     <div className="grid sm:grid-cols-2 gap-3 sm:gap-4">
                        {/* Reduced gap */}
                        <div className="group">
                           <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 group-focus-within:text-blue-600 transition-colors">
                              {/* Reduced margin */}
                              Email Address
                           </label>
                           <div className="relative">
                              <input
                                 type="email"
                                 value={formData.email}
                                 onChange={(e) =>
                                    updateField('email', e.target.value)
                                 }
                                 className={`w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base border-2 rounded-lg sm:rounded-xl transition-all duration-300 bg-white/50 dark:bg-gray-700/50 backdrop-blur-sm
                                    ${
                                       errors.email
                                          ? 'border-red-300 focus:border-red-500 focus:ring-red-200'
                                          : 'border-gray-200 dark:border-gray-600 focus:border-blue-500 focus:ring-blue-200 hover:border-gray-300'
                                    } 
                                    dark:text-white focus:ring-4 focus:outline-none shadow-sm hover:shadow-md`}
                                 placeholder="you@example.com"
                              />
                              <div className="absolute inset-y-0 right-0 pr-4 flex items-center">
                                 <svg
                                    className="h-5 w-5 text-gray-400"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                 >
                                    <path
                                       strokeLinecap="round"
                                       strokeLinejoin="round"
                                       strokeWidth="2"
                                       d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207"
                                    />
                                 </svg>
                              </div>
                           </div>
                           {errors.email && (
                              <p className="mt-2 text-sm text-red-600 dark:text-red-400 flex items-center">
                                 <svg
                                    className="h-4 w-4 mr-1"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                 >
                                    <path
                                       strokeLinecap="round"
                                       strokeLinejoin="round"
                                       strokeWidth="2"
                                       d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                                    />
                                 </svg>
                                 {errors.email}
                              </p>
                           )}
                        </div>

                        <div className="group">
                           <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 group-focus-within:text-blue-600 transition-colors">
                              {/* Reduced margin */}
                              Aadhar Number
                           </label>
                           <div className="relative">
                              <input
                                 type="tel"
                                 inputMode="numeric"
                                 value={formData.aadharNumber}
                                 onChange={(e) =>
                                    updateField(
                                       'aadharNumber',
                                       e.target.value
                                          .replace(/\D/g, '')
                                          .slice(0, 12)
                                    )
                                 }
                                 className={`w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base border-2 rounded-lg sm:rounded-xl transition-all duration-300 bg-white/50 dark:bg-gray-700/50 backdrop-blur-sm
                                    ${
                                       errors.aadharNumber
                                          ? 'border-red-300 focus:border-red-500 focus:ring-red-200'
                                          : 'border-gray-200 dark:border-gray-600 focus:border-blue-500 focus:ring-blue-200 hover:border-gray-300'
                                    } 
                                    dark:text-white focus:ring-4 focus:outline-none shadow-sm hover:shadow-md`}
                                 placeholder="12-digit Aadhar number"
                              />
                              <div className="absolute inset-y-0 right-0 pr-4 flex items-center">
                                 <svg
                                    className="h-5 w-5 text-gray-400"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                 >
                                    <path
                                       strokeLinecap="round"
                                       strokeLinejoin="round"
                                       strokeWidth="2"
                                       d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2M15 11h3m-3 4h2"
                                    />
                                 </svg>
                              </div>
                           </div>
                           {errors.aadharNumber && (
                              <p className="mt-2 text-sm text-red-600 dark:text-red-400 flex items-center">
                                 <svg
                                    className="h-4 w-4 mr-1"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                 >
                                    <path
                                       strokeLinecap="round"
                                       strokeLinejoin="round"
                                       strokeWidth="2"
                                       d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                                    />
                                 </svg>
                                 {errors.aadharNumber}
                              </p>
                           )}
                        </div>
                     </div>

                     {/* Pincode & Locality Row */}
                     <div className="grid sm:grid-cols-2 gap-3 sm:gap-4">
                        {/* Reduced gap */}
                        <div className="group">
                           <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 group-focus-within:text-blue-600 transition-colors">
                              {/* Reduced margin */}
                              Pincode
                           </label>
                           <div className="relative">
                              <input
                                 type="tel"
                                 inputMode="numeric"
                                 value={formData.pincode}
                                 onChange={(e) =>
                                    updateField(
                                       'pincode',
                                       e.target.value
                                          .replace(/\D/g, '')
                                          .slice(0, 6)
                                    )
                                 }
                                 className={`w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base border-2 rounded-lg sm:rounded-xl transition-all duration-300 bg-white/50 dark:bg-gray-700/50 backdrop-blur-sm
                                    ${
                                       errors.pincode
                                          ? 'border-red-300 focus:border-red-500 focus:ring-red-200'
                                          : 'border-gray-200 dark:border-gray-600 focus:border-blue-500 focus:ring-blue-200 hover:border-gray-300'
                                    } 
                                    dark:text-white focus:ring-4 focus:outline-none shadow-sm hover:shadow-md`}
                                 placeholder="6-digit pincode"
                              />
                              <div className="absolute inset-y-0 right-0 pr-4 flex items-center">
                                 <svg
                                    className="h-5 w-5 text-gray-400"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                 >
                                    <path
                                       strokeLinecap="round"
                                       strokeLinejoin="round"
                                       strokeWidth="2"
                                       d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                                    />
                                    <path
                                       strokeLinecap="round"
                                       strokeLinejoin="round"
                                       strokeWidth="2"
                                       d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                                    />
                                 </svg>
                              </div>
                           </div>
                           {errors.pincode && (
                              <p className="mt-2 text-sm text-red-600 dark:text-red-400 flex items-center">
                                 <svg
                                    className="h-4 w-4 mr-1"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                 >
                                    <path
                                       strokeLinecap="round"
                                       strokeLinejoin="round"
                                       strokeWidth="2"
                                       d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                                    />
                                 </svg>
                                 {errors.pincode}
                              </p>
                           )}
                        </div>

                        <div className="group">
                           <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 group-focus-within:text-blue-600 transition-colors">
                              {/* Reduced margin */}
                              Locality
                           </label>
                           <div className="relative">
                              <select
                                 value={formData.locality}
                                 onChange={(e) =>
                                    updateField('locality', e.target.value)
                                 }
                                 className={`w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base border-2 rounded-lg sm:rounded-xl transition-all duration-300 bg-white/50 dark:bg-gray-700/50 backdrop-blur-sm appearance-none cursor-pointer
                                    ${
                                       errors.locality
                                          ? 'border-red-300 focus:border-red-500 focus:ring-red-200'
                                          : 'border-gray-200 dark:border-gray-600 focus:border-blue-500 focus:ring-blue-200 hover:border-gray-300'
                                    } 
                                    dark:text-white focus:ring-4 focus:outline-none shadow-sm hover:shadow-md`}
                              >
                                 <option value="">Select your locality</option>
                                 {LOCALITIES.map((loc) => (
                                    <option key={loc} value={loc}>
                                       {loc}
                                    </option>
                                 ))}
                              </select>
                              <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                                 <svg
                                    className="h-5 w-5 text-gray-400"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                 >
                                    <path
                                       strokeLinecap="round"
                                       strokeLinejoin="round"
                                       strokeWidth="2"
                                       d="M19 9l-7 7-7-7"
                                    />
                                 </svg>
                              </div>
                           </div>
                           {errors.locality && (
                              <p className="mt-2 text-sm text-red-600 dark:text-red-400 flex items-center">
                                 <svg
                                    className="h-4 w-4 mr-1"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                 >
                                    <path
                                       strokeLinecap="round"
                                       strokeLinejoin="round"
                                       strokeWidth="2"
                                       d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                                    />
                                 </svg>
                                 {errors.locality}
                              </p>
                           )}
                        </div>
                     </div>

                     {/* Services/Skills Section */}
                     <div className="group">
                        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 sm:mb-3 group-focus-within:text-blue-600 transition-colors">
                           Services & Skills
                           <span className="block text-xs font-normal text-gray-500 dark:text-gray-400 mt-1">
                              Select all services you can provide (choose at
                              least one)
                           </span>
                        </label>
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-1.5 sm:gap-2">
                           {AVAILABLE_SERVICES.map((service) => {
                              const isSelected =
                                 formData.services.includes(service)
                              return (
                                 <button
                                    key={service}
                                    type="button"
                                    onClick={() => toggleService(service)}
                                    className={`relative px-2 sm:px-3 py-2 sm:py-3 rounded-lg border-2 text-xs font-medium transition-all duration-300 transform active:scale-95 sm:hover:scale-105 focus:outline-none focus:ring-4 min-h-[60px] sm:min-h-[70px]
                                       ${
                                          isSelected
                                             ? 'border-blue-500 bg-gradient-to-r from-blue-50 to-blue-100 dark:from-blue-900/50 dark:to-blue-800/50 text-blue-700 dark:text-blue-300 shadow-lg focus:ring-blue-200 dark:focus:ring-blue-800'
                                             : 'border-gray-200 dark:border-gray-600 bg-white/50 dark:bg-gray-700/50 text-gray-700 dark:text-gray-300 hover:border-gray-300 dark:hover:border-gray-500 focus:ring-gray-200 dark:focus:ring-gray-600'
                                       }
                                    `}
                                 >
                                    {/* Checkmark icon for selected items */}
                                    {isSelected && (
                                       <div className="absolute -top-1 -right-1 w-4 h-4 sm:w-5 sm:h-5 bg-blue-500 rounded-full flex items-center justify-center shadow-lg">
                                          <svg
                                             className="w-2 h-2 sm:w-2.5 sm:h-2.5 text-white"
                                             fill="none"
                                             stroke="currentColor"
                                             viewBox="0 0 24 24"
                                          >
                                             <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth="3"
                                                d="M5 13l4 4L19 7"
                                             />
                                          </svg>
                                       </div>
                                    )}

                                    {/* Service icons */}
                                    <div className="flex flex-col items-center space-y-1">
                                       <div
                                          className={`w-5 h-5 sm:w-6 sm:h-6 rounded-full flex items-center justify-center ${
                                             isSelected
                                                ? 'bg-blue-500 text-white'
                                                : 'bg-gray-200 dark:bg-gray-600 text-gray-600 dark:text-gray-300'
                                          }`}
                                       >
                                          {service === 'Full-Time Maid' && (
                                             <svg
                                                className="w-2.5 h-2.5 sm:w-3 sm:h-3"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                             >
                                                <path
                                                   strokeLinecap="round"
                                                   strokeLinejoin="round"
                                                   strokeWidth="2"
                                                   d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                                                />
                                             </svg>
                                          )}
                                          {service === 'Part-Time Maid' && (
                                             <svg
                                                className="w-2.5 h-2.5 sm:w-3 sm:h-3"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                             >
                                                <path
                                                   strokeLinecap="round"
                                                   strokeLinejoin="round"
                                                   strokeWidth="2"
                                                   d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                                                />
                                             </svg>
                                          )}
                                          {service === 'Cook' && (
                                             <svg
                                                className="w-2.5 h-2.5 sm:w-3 sm:h-3"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                             >
                                                <path
                                                   strokeLinecap="round"
                                                   strokeLinejoin="round"
                                                   strokeWidth="2"
                                                   d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3"
                                                />
                                             </svg>
                                          )}
                                          {service === 'Babysitter' && (
                                             <svg
                                                className="w-2.5 h-2.5 sm:w-3 sm:h-3"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                             >
                                                <path
                                                   strokeLinecap="round"
                                                   strokeLinejoin="round"
                                                   strokeWidth="2"
                                                   d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                                                />
                                             </svg>
                                          )}
                                          {service === 'Elderly Care' && (
                                             <svg
                                                className="w-2.5 h-2.5 sm:w-3 sm:h-3"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                             >
                                                <path
                                                   strokeLinecap="round"
                                                   strokeLinejoin="round"
                                                   strokeWidth="2"
                                                   d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                                                />
                                             </svg>
                                          )}
                                          {service === 'Japa Maid' && (
                                             <svg
                                                className="w-2.5 h-2.5 sm:w-3 sm:h-3"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                             >
                                                <path
                                                   strokeLinecap="round"
                                                   strokeLinejoin="round"
                                                   strokeWidth="2"
                                                   d="M19 14l-7 7m0 0l-7-7m7 7V3"
                                                />
                                             </svg>
                                          )}
                                          {service === 'Driver' && (
                                             <svg
                                                className="w-2.5 h-2.5 sm:w-3 sm:h-3"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                             >
                                                <path
                                                   strokeLinecap="round"
                                                   strokeLinejoin="round"
                                                   strokeWidth="2"
                                                   d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                                                />
                                             </svg>
                                          )}
                                       </div>
                                       <span className="text-center leading-tight text-[9px] sm:text-[10px] font-medium">
                                          {service}
                                       </span>
                                    </div>
                                 </button>
                              )
                           })}
                        </div>
                        {errors.services && (
                           <p className="mt-3 text-sm text-red-600 dark:text-red-400 flex items-center">
                              <svg
                                 className="h-4 w-4 mr-1"
                                 fill="none"
                                 stroke="currentColor"
                                 viewBox="0 0 24 24"
                              >
                                 <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                                 />
                              </svg>
                              {errors.services}
                           </p>
                        )}
                        <div className="mt-2 text-xs text-gray-500 dark:text-gray-400">
                           <strong>{formData.services.length}</strong> service
                           {formData.services.length !== 1 ? 's' : ''} selected
                        </div>
                     </div>

                     {/* Submit Button */}
                     <div className="pt-3 sm:pt-4">
                        <button
                           type="submit"
                           disabled={isSubmitting}
                           className="group relative w-full overflow-hidden bg-gradient-to-r from-blue-600 via-purple-600 to-emerald-600 hover:from-blue-700 hover:via-purple-700 hover:to-emerald-700 text-white font-bold py-3 sm:py-4 px-4 sm:px-6 rounded-lg sm:rounded-xl transition-all duration-500 transform active:scale-95 sm:hover:scale-[1.02] hover:shadow-2xl focus:outline-none focus:ring-4 focus:ring-blue-300 dark:focus:ring-blue-800 disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none text-sm sm:text-base shadow-xl"
                        >
                           {/* Animated background */}
                           <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-emerald-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>

                           {/* Button content */}
                           <div className="relative flex items-center justify-center">
                              {isSubmitting ? (
                                 <>
                                    <svg
                                       className="animate-spin -ml-1 mr-3 h-6 w-6 text-white"
                                       xmlns="http://www.w3.org/2000/svg"
                                       fill="none"
                                       viewBox="0 0 24 24"
                                    >
                                       <circle
                                          className="opacity-25"
                                          cx="12"
                                          cy="12"
                                          r="10"
                                          stroke="currentColor"
                                          strokeWidth="4"
                                       ></circle>
                                       <path
                                          className="opacity-75"
                                          fill="currentColor"
                                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                                       ></path>
                                    </svg>
                                    Submitting Registration...
                                 </>
                              ) : (
                                 <>
                                    <span className="mr-2">
                                       Submit Registration
                                    </span>
                                    <svg
                                       className="w-6 h-6 transform group-hover:translate-x-1 transition-transform duration-300"
                                       fill="none"
                                       stroke="currentColor"
                                       viewBox="0 0 24 24"
                                    >
                                       <path
                                          strokeLinecap="round"
                                          strokeLinejoin="round"
                                          strokeWidth="2"
                                          d="M13 7l5 5m0 0l-5 5m5-5H6"
                                       />
                                    </svg>
                                 </>
                              )}
                           </div>

                           {/* Shine effect */}
                           <div className="absolute top-0 -inset-full h-full w-1/2 z-5 block transform -skew-x-12 bg-gradient-to-r from-transparent to-white opacity-20 group-hover:animate-shine"></div>
                        </button>
                     </div>

                     {/* Additional Info */}
                     <div className="text-center pt-3 sm:pt-4 border-t border-gray-200 dark:border-gray-700">
                        <div className="flex flex-col sm:flex-row items-center justify-center space-y-2 sm:space-y-0 sm:space-x-6 text-xs sm:text-sm text-gray-600 dark:text-gray-400">
                           <div className="flex items-center">
                              <svg
                                 className="w-3 h-3 sm:w-4 sm:h-4 mr-2 text-green-500"
                                 fill="none"
                                 stroke="currentColor"
                                 viewBox="0 0 24 24"
                              >
                                 <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                                 />
                              </svg>
                              Secure & Confidential
                           </div>
                           <div className="flex items-center">
                              <svg
                                 className="w-3 h-3 sm:w-4 sm:h-4 mr-2 text-blue-500"
                                 fill="none"
                                 stroke="currentColor"
                                 viewBox="0 0 24 24"
                              >
                                 <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                                 />
                              </svg>
                              Quick Response
                           </div>
                           <div className="flex items-center">
                              <svg
                                 className="w-3 h-3 sm:w-4 sm:h-4 mr-2 text-purple-500"
                                 fill="none"
                                 stroke="currentColor"
                                 viewBox="0 0 24 24"
                              >
                                 <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                                 />
                              </svg>
                              Trusted Platform
                           </div>
                        </div>
                        <p className="mt-2 sm:mt-3 text-xs text-gray-500 dark:text-gray-400 max-w-md mx-auto px-4">
                           Your information is protected and will only be used
                           for employment verification and communication
                           purposes.
                        </p>
                     </div>
                  </form>
               </div>

               {/* Bottom decorative elements */}
               <div className="mt-6 sm:mt-8 text-center">
                  <div className="inline-flex items-center space-x-2 text-gray-400 dark:text-gray-500">
                     <div className="w-8 sm:w-12 h-px bg-gradient-to-r from-transparent to-gray-300"></div>
                     <svg
                        className="w-4 h-4 sm:w-5 sm:h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                     >
                        <path
                           strokeLinecap="round"
                           strokeLinejoin="round"
                           strokeWidth="2"
                           d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
                        />
                     </svg>
                     <div className="w-8 sm:w-12 h-px bg-gradient-to-l from-transparent to-gray-300"></div>
                  </div>
               </div>
            </div>
         </div>

         {/* Custom CSS for animations */}
         <style jsx>{`
            @keyframes shine {
               0% {
                  transform: translateX(-100%);
               }
               100% {
                  transform: translateX(100%);
               }
            }
            .animate-shine {
               animation: shine 0.6s;
            }
         `}</style>
      </div>
   )
}
