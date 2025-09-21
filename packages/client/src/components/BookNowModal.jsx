import { useState, useMemo, useEffect, useRef } from 'react'
import config from '../config/env.js'
import { LOCALITIES } from '../config/location.js'

// Get data from environment configuration
const SERVICES = config.services.availableServices
const TIMINGS = config.services.timings

// Salary options based on timing from environment
const SALARY_OPTIONS = config.pricing

export default function BookNowModal({ isOpen, onClose }) {
   const [step, setStep] = useState(1)
   const [selectedService, setSelectedService] = useState('')
   const [details, setDetails] = useState({
      name: '',
      phone: '',
      email: '',
      city: config.company.location,
      locality: '',
   })
   const [selection, setSelection] = useState({ timing: '', minSalary: '' })
   const [errors, setErrors] = useState({})
   const [isSubmitting, setIsSubmitting] = useState(false)
   const [localitySearch, setLocalitySearch] = useState('')
   const [showLocalityDropdown, setShowLocalityDropdown] = useState(false)
   const localityDropdownRef = useRef(null)

   const canClose = useMemo(() => true, [])

   // Close dropdown when clicking outside
   useEffect(() => {
      const handleClickOutside = (event) => {
         if (
            localityDropdownRef.current &&
            !localityDropdownRef.current.contains(event.target)
         ) {
            setShowLocalityDropdown(false)
         }
      }

      document.addEventListener('mousedown', handleClickOutside)
      return () => {
         document.removeEventListener('mousedown', handleClickOutside)
      }
   }, [])

   // Filter localities based on search
   const filteredLocalities = useMemo(() => {
      if (!localitySearch.trim()) {
         return LOCALITIES
      }
      return LOCALITIES.filter((locality) =>
         locality.toLowerCase().includes(localitySearch.toLowerCase())
      )
   }, [localitySearch])

   const resetAll = () => {
      setStep(1)
      setSelectedService('')
      setDetails({
         name: '',
         phone: '',
         email: '',
         city: config.company.location,
         locality: '',
      })
      setSelection({ timing: '', minSalary: '' })
      setErrors({})
      setLocalitySearch('')
      setShowLocalityDropdown(false)
   }

   const handleLocalitySelect = (locality) => {
      setDetails({ ...details, locality })
      setLocalitySearch(locality)
      setShowLocalityDropdown(false)
      if (errors.locality) {
         setErrors({ ...errors, locality: '' })
      }
   }

   const handleClose = () => {
      if (canClose) {
         resetAll()
         onClose?.()
      }
   }

   const nextFromService = () => {
      if (!selectedService) {
         setErrors({ service: 'Please select a service' })
         return
      }
      setErrors({})
      setStep(2)
   }

   const nextFromDetails = () => {
      const nextErrors = {}
      if (!details.name.trim()) nextErrors.name = 'Name is required'
      if (!/^\d{10}$/.test(details.phone))
         nextErrors.phone = 'Valid 10-digit phone required'
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(details.email))
         nextErrors.email = 'Valid email required'
      if (details.city !== config.company.location)
         nextErrors.city = `Only ${config.company.location} is available right now`
      if (!details.locality) nextErrors.locality = 'Select a locality'

      setErrors(nextErrors)
      if (Object.keys(nextErrors).length > 0) return
      setStep(3)
   }

   const submitSelection = async () => {
      const nextErrors = {}
      if (!selection.timing) nextErrors.timing = 'Select a timing'
      if (!selection.minSalary || Number(selection.minSalary) <= 0)
         nextErrors.minSalary = 'Enter minimum salary'
      setErrors(nextErrors)
      if (Object.keys(nextErrors).length > 0) return

      setIsSubmitting(true)

      try {
         const bookingData = {
            service: selectedService,
            customerDetails: {
               name: details.name,
               phone: details.phone,
               email: details.email,
               city: details.city,
               locality: details.locality,
            },
            preferences: {
               timing: selection.timing,
               minSalary: Number(selection.minSalary),
            },
         }

         const response = await fetch(`${config.api.baseUrl}/api/bookings`, {
            method: 'POST',
            headers: {
               'Content-Type': 'application/json',
            },
            body: JSON.stringify(bookingData),
         })

         const data = await response.json()

         if (!response.ok) {
            setErrors({ submit: data.message || 'Booking failed' })
            return
         }

         // Success
         alert(
            'Booking request submitted successfully! Our team will contact you soon.'
         )
         handleClose()
      } catch (error) {
         console.error('Booking error:', error)
         setErrors({ submit: 'Network error. Please try again.' })
      } finally {
         setIsSubmitting(false)
      }
   }

   if (!isOpen) return null

   return (
      <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center">
         {/* Backdrop */}
         <div className="absolute inset-0 bg-black/50" onClick={handleClose} />

         {/* Modal */}
         <div className="relative w-full sm:w-[560px] max-w-[95vw] bg-white dark:bg-gray-900 rounded-t-2xl sm:rounded-2xl shadow-2xl overflow-hidden">
            {/* Header */}
            <div className="px-5 py-4 border-b border-gray-200 dark:border-gray-800 flex items-center justify-between">
               <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Book Now
               </h3>
               <button
                  onClick={handleClose}
                  className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800"
               >
                  <svg
                     className="w-5 h-5"
                     fill="none"
                     stroke="currentColor"
                     viewBox="0 0 24 24"
                  >
                     <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M6 18L18 6M6 6l12 12"
                     />
                  </svg>
               </button>
            </div>

            {/* Steps indicator */}
            <div className="px-5 py-3 flex items-center justify-between text-sm">
               <div
                  className={`flex-1 text-center ${step === 1 ? 'font-bold text-blue-600' : 'text-gray-500'}`}
               >
                  Service
               </div>
               <div className="w-8 h-[2px] bg-gray-200 dark:bg-gray-700 mx-2" />
               <div
                  className={`flex-1 text-center ${step === 2 ? 'font-bold text-blue-600' : 'text-gray-500'}`}
               >
                  Details
               </div>
               <div className="w-8 h-[2px] bg-gray-200 dark:bg-gray-700 mx-2" />
               <div
                  className={`flex-1 text-center ${step === 3 ? 'font-bold text-blue-600' : 'text-gray-500'}`}
               >
                  Timing & Salary
               </div>
            </div>

            {/* Body */}
            <div className="px-5 py-5">
               {step === 1 && (
                  <div>
                     <h4 className="text-base font-semibold mb-3 text-gray-800 dark:text-gray-100">
                        Select a service
                     </h4>
                     <div className="grid grid-cols-2 gap-3">
                        {SERVICES.map((s) => (
                           <button
                              key={s}
                              onClick={() => setSelectedService(s)}
                              className={`px-4 py-3 rounded-xl border text-sm font-medium transition-all ${
                                 selectedService === s
                                    ? 'border-blue-500 text-blue-700 bg-blue-50 dark:bg-blue-900/30'
                                    : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                              }`}
                           >
                              {s}
                           </button>
                        ))}
                     </div>
                     {errors.service && (
                        <p className="mt-3 text-sm text-red-600">
                           {errors.service}
                        </p>
                     )}
                     <div className="mt-5 flex justify-end">
                        <button
                           onClick={nextFromService}
                           className="px-5 py-2.5 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700"
                        >
                           Next
                        </button>
                     </div>
                  </div>
               )}

               {step === 2 && (
                  <div className="space-y-4">
                     <div>
                        <label className="block text-sm font-medium mb-1">
                           Full Name
                        </label>
                        <input
                           type="text"
                           value={details.name}
                           onChange={(e) =>
                              setDetails({ ...details, name: e.target.value })
                           }
                           className="w-full px-4 py-2.5 border rounded-lg bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                           placeholder="Enter your full name"
                        />
                        {errors.name && (
                           <p className="mt-1 text-sm text-red-600">
                              {errors.name}
                           </p>
                        )}
                     </div>

                     <div>
                        <label className="block text-sm font-medium mb-1">
                           Phone Number
                        </label>
                        <input
                           type="tel"
                           inputMode="numeric"
                           value={details.phone}
                           onChange={(e) =>
                              setDetails({
                                 ...details,
                                 phone: e.target.value
                                    .replace(/\D/g, '')
                                    .slice(0, 10),
                              })
                           }
                           className="w-full px-4 py-2.5 border rounded-lg bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                           placeholder="10-digit phone number"
                        />
                        {errors.phone && (
                           <p className="mt-1 text-sm text-red-600">
                              {errors.phone}
                           </p>
                        )}
                     </div>

                     <div>
                        <label className="block text-sm font-medium mb-1">
                           Email
                        </label>
                        <input
                           type="email"
                           value={details.email}
                           onChange={(e) =>
                              setDetails({ ...details, email: e.target.value })
                           }
                           className="w-full px-4 py-2.5 border rounded-lg bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                           placeholder="you@example.com"
                        />
                        {errors.email && (
                           <p className="mt-1 text-sm text-red-600">
                              {errors.email}
                           </p>
                        )}
                     </div>

                     <div className="grid grid-cols-2 gap-3">
                        <div>
                           <label className="block text-sm font-medium mb-1">
                              City
                           </label>
                           <select
                              value={details.city}
                              onChange={(e) =>
                                 setDetails({
                                    ...details,
                                    city: e.target.value,
                                 })
                              }
                              className="w-full px-4 py-2.5 border rounded-lg bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                           >
                              <option value={config.company.location}>
                                 {config.company.location}
                              </option>
                           </select>
                           {errors.city && (
                              <p className="mt-1 text-sm text-red-600">
                                 {errors.city}
                              </p>
                           )}
                        </div>
                        <div>
                           <label className="block text-sm font-medium mb-1">
                              Locality
                           </label>
                           <div className="relative" ref={localityDropdownRef}>
                              <input
                                 type="text"
                                 value={localitySearch}
                                 onChange={(e) => {
                                    setLocalitySearch(e.target.value)
                                    setShowLocalityDropdown(true)
                                    if (e.target.value.trim() === '') {
                                       setDetails({ ...details, locality: '' })
                                    }
                                 }}
                                 onFocus={() => setShowLocalityDropdown(true)}
                                 className="w-full px-4 py-2.5 border rounded-lg bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                 placeholder="Search locality or pincode..."
                              />
                              {showLocalityDropdown &&
                                 filteredLocalities.length > 0 && (
                                    <div className="absolute z-50 w-full mt-1 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg max-h-48 overflow-y-auto">
                                       {filteredLocalities
                                          .slice(0, 50)
                                          .map((locality) => (
                                             <button
                                                key={locality}
                                                type="button"
                                                onClick={() =>
                                                   handleLocalitySelect(
                                                      locality
                                                   )
                                                }
                                                className="w-full text-left px-4 py-2 text-sm hover:bg-gray-50 dark:hover:bg-gray-700 focus:bg-gray-50 dark:focus:bg-gray-700 focus:outline-none"
                                             >
                                                {locality}
                                             </button>
                                          ))}
                                       {filteredLocalities.length > 50 && (
                                          <div className="px-4 py-2 text-xs text-gray-500 border-t border-gray-200 dark:border-gray-700">
                                             Showing first 50 results. Continue
                                             typing to narrow down.
                                          </div>
                                       )}
                                    </div>
                                 )}
                              {showLocalityDropdown &&
                                 filteredLocalities.length === 0 &&
                                 localitySearch.trim() && (
                                    <div className="absolute z-50 w-full mt-1 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg">
                                       <div className="px-4 py-3 text-sm text-gray-500">
                                          No localities found matching "
                                          {localitySearch}"
                                       </div>
                                    </div>
                                 )}
                           </div>
                           {errors.locality && (
                              <p className="mt-1 text-sm text-red-600">
                                 {errors.locality}
                              </p>
                           )}
                           <p className="mt-1 text-xs text-gray-500">
                              We serve {LOCALITIES.length} locations across
                              Mumbai
                           </p>
                        </div>
                     </div>

                     <div className="mt-5 flex justify-between">
                        <button
                           onClick={() => setStep(1)}
                           className="px-4 py-2.5 rounded-lg border border-gray-200 dark:border-gray-700"
                        >
                           Back
                        </button>
                        <button
                           onClick={nextFromDetails}
                           className="px-5 py-2.5 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700"
                        >
                           Next
                        </button>
                     </div>
                  </div>
               )}

               {step === 3 && (
                  <div className="space-y-4">
                     <div>
                        <label className="block text-sm font-medium mb-2">
                           Select timing
                        </label>
                        <div className="flex gap-3">
                           {TIMINGS.map((t) => (
                              <button
                                 key={t}
                                 onClick={() =>
                                    setSelection({
                                       ...selection,
                                       timing: t,
                                       minSalary: '',
                                    })
                                 }
                                 className={`px-4 py-2 rounded-xl border text-sm font-medium transition-all ${
                                    selection.timing === t
                                       ? 'border-blue-500 text-blue-700 bg-blue-50 dark:bg-blue-900/30'
                                       : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                                 }`}
                              >
                                 {t} hours
                              </button>
                           ))}
                        </div>
                        {errors.timing && (
                           <p className="mt-1 text-sm text-red-600">
                              {errors.timing}
                           </p>
                        )}
                     </div>

                     {selection.timing && (
                        <div>
                           <label className="block text-sm font-medium mb-1">
                              Select salary range (₹/month)
                           </label>
                           <select
                              value={selection.minSalary}
                              onChange={(e) =>
                                 setSelection({
                                    ...selection,
                                    minSalary: e.target.value,
                                 })
                              }
                              className="w-full px-4 py-2.5 border rounded-lg bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                           >
                              <option value="">Select salary range</option>
                              {SALARY_OPTIONS[selection.timing]?.map(
                                 (option) => (
                                    <option
                                       key={option.value}
                                       value={option.value}
                                    >
                                       {option.label}
                                    </option>
                                 )
                              )}
                           </select>
                           {errors.minSalary && (
                              <p className="mt-1 text-sm text-red-600">
                                 {errors.minSalary}
                              </p>
                           )}
                           <p className="mt-1 text-xs text-gray-500">
                              Salary ranges for {selection.timing} hours of work
                           </p>
                        </div>
                     )}

                     {errors.submit && (
                        <div className="mt-4 p-3 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800">
                           <p className="text-sm text-red-600 dark:text-red-400">
                              {errors.submit}
                           </p>
                        </div>
                     )}
                     <div className="mt-5 flex justify-between">
                        <button
                           onClick={() => setStep(2)}
                           className="px-4 py-2.5 rounded-lg border border-gray-200 dark:border-gray-700"
                        >
                           Back
                        </button>
                        <button
                           onClick={submitSelection}
                           disabled={isSubmitting}
                           className="px-5 py-2.5 rounded-lg bg-emerald-600 text-white font-semibold hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                           {isSubmitting ? 'Submitting...' : 'Submit'}
                        </button>
                     </div>
                  </div>
               )}
            </div>
         </div>
      </div>
   )
}
