import { useState, useMemo } from 'react'

const SERVICES = [
	'Full-Time Maid',
	'Part-Time Maid',
	'Cook',
	'Babysitter',
	'Elderly Care',
]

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
]

const TIMINGS = ['8', '10', '12']

export default function BookNowModal({ isOpen, onClose }) {
	const [step, setStep] = useState(1)
	const [selectedService, setSelectedService] = useState('')
	const [details, setDetails] = useState({
		name: '',
		phone: '',
		email: '',
		city: 'Mumbai',
		locality: '',
	})
	const [selection, setSelection] = useState({ timing: '', minSalary: '' })
	const [errors, setErrors] = useState({})

	const canClose = useMemo(() => true, [])

	const resetAll = () => {
		setStep(1)
		setSelectedService('')
		setDetails({ name: '', phone: '', email: '', city: 'Mumbai', locality: '' })
		setSelection({ timing: '', minSalary: '' })
		setErrors({})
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
		if (!/^\d{10}$/.test(details.phone)) nextErrors.phone = 'Valid 10-digit phone required'
		if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(details.email)) nextErrors.email = 'Valid email required'
		if (details.city !== 'Mumbai') nextErrors.city = 'Only Mumbai is available right now'
		if (!details.locality) nextErrors.locality = 'Select a locality'

		setErrors(nextErrors)
		if (Object.keys(nextErrors).length > 0) return
		setStep(3)
	}

	const submitSelection = () => {
		const nextErrors = {}
		if (!selection.timing) nextErrors.timing = 'Select a timing'
		if (!selection.minSalary || Number(selection.minSalary) <= 0)
			nextErrors.minSalary = 'Enter minimum salary'
		setErrors(nextErrors)
		if (Object.keys(nextErrors).length > 0) return

		// For now, just show a simple confirmation. You can POST to backend later.
		alert('Booking request submitted! Our team will contact you shortly.')
		handleClose()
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
					<h3 className="text-lg font-semibold text-gray-900 dark:text-white">Book Now</h3>
					<button onClick={handleClose} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800">
						<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
						</svg>
					</button>
				</div>

				{/* Steps indicator */}
				<div className="px-5 py-3 flex items-center justify-between text-sm">
					<div className={`flex-1 text-center ${step === 1 ? 'font-bold text-blue-600' : 'text-gray-500'}`}>Service</div>
					<div className="w-8 h-[2px] bg-gray-200 dark:bg-gray-700 mx-2" />
					<div className={`flex-1 text-center ${step === 2 ? 'font-bold text-blue-600' : 'text-gray-500'}`}>Details</div>
					<div className="w-8 h-[2px] bg-gray-200 dark:bg-gray-700 mx-2" />
					<div className={`flex-1 text-center ${step === 3 ? 'font-bold text-blue-600' : 'text-gray-500'}`}>Timing & Salary</div>
				</div>

				{/* Body */}
				<div className="px-5 py-5">
					{step === 1 && (
						<div>
							<h4 className="text-base font-semibold mb-3 text-gray-800 dark:text-gray-100">Select a service</h4>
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
								<p className="mt-3 text-sm text-red-600">{errors.service}</p>
							)}
							<div className="mt-5 flex justify-end">
								<button onClick={nextFromService} className="px-5 py-2.5 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700">Next</button>
							</div>
						</div>
					)}

					{step === 2 && (
						<div className="space-y-4">
							<div>
								<label className="block text-sm font-medium mb-1">Full Name</label>
								<input
									type="text"
									value={details.name}
									onChange={(e) => setDetails({ ...details, name: e.target.value })}
									className="w-full px-4 py-2.5 border rounded-lg bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
									placeholder="Enter your full name"
								/>
								{errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
							</div>

							<div>
								<label className="block text-sm font-medium mb-1">Phone Number</label>
								<input
									type="tel"
									inputMode="numeric"
									value={details.phone}
									onChange={(e) => setDetails({ ...details, phone: e.target.value.replace(/\D/g, '').slice(0, 10) })}
									className="w-full px-4 py-2.5 border rounded-lg bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
									placeholder="10-digit phone number"
								/>
								{errors.phone && <p className="mt-1 text-sm text-red-600">{errors.phone}</p>}
							</div>

							<div>
								<label className="block text-sm font-medium mb-1">Email</label>
								<input
									type="email"
									value={details.email}
									onChange={(e) => setDetails({ ...details, email: e.target.value })}
									className="w-full px-4 py-2.5 border rounded-lg bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
									placeholder="you@example.com"
								/>
								{errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
							</div>

							<div className="grid grid-cols-2 gap-3">
								<div>
									<label className="block text-sm font-medium mb-1">City</label>
									<select
										value={details.city}
										onChange={(e) => setDetails({ ...details, city: e.target.value })}
										className="w-full px-4 py-2.5 border rounded-lg bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
									>
										<option value="Mumbai">Mumbai</option>
									</select>
									{errors.city && <p className="mt-1 text-sm text-red-600">{errors.city}</p>}
								</div>
								<div>
									<label className="block text-sm font-medium mb-1">Locality</label>
									<select
										value={details.locality}
										onChange={(e) => setDetails({ ...details, locality: e.target.value })}
										className="w-full px-4 py-2.5 border rounded-lg bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
									>
										<option value="">Select locality</option>
										{LOCALITIES.map((l) => (
											<option key={l} value={l}>{l}</option>
										))}
									</select>
									{errors.locality && <p className="mt-1 text-sm text-red-600">{errors.locality}</p>}
								</div>
							</div>

							<div className="mt-5 flex justify-between">
								<button onClick={() => setStep(1)} className="px-4 py-2.5 rounded-lg border border-gray-200 dark:border-gray-700">Back</button>
								<button onClick={nextFromDetails} className="px-5 py-2.5 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700">Next</button>
							</div>
						</div>
					)}

					{step === 3 && (
						<div className="space-y-4">
							<div>
								<label className="block text-sm font-medium mb-2">Select timing</label>
								<div className="flex gap-3">
									{TIMINGS.map((t) => (
										<button
											key={t}
											onClick={() => setSelection({ ...selection, timing: t })}
											className={`px-4 py-2 rounded-xl border text-sm font-medium transition-all ${
												selection.timing === t
													? 'border-blue-500 text-blue-700 bg-blue-50 dark:bg-blue-900/30'
													: 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
											}`}
										>
											{t}
										</button>
									))}
								</div>
								{errors.timing && <p className="mt-1 text-sm text-red-600">{errors.timing}</p>}
							</div>

							<div>
								<label className="block text-sm font-medium mb-1">Minimum salary (₹/month)</label>
								<input
									type="number"
									min="0"
									value={selection.minSalary}
									onChange={(e) => setSelection({ ...selection, minSalary: e.target.value })}
									className="w-full px-4 py-2.5 border rounded-lg bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
									placeholder="e.g., 12000"
								/>
								{errors.minSalary && <p className="mt-1 text-sm text-red-600">{errors.minSalary}</p>}
							</div>

							<div className="mt-5 flex justify-between">
								<button onClick={() => setStep(2)} className="px-4 py-2.5 rounded-lg border border-gray-200 dark:border-gray-700">Back</button>
								<button onClick={submitSelection} className="px-5 py-2.5 rounded-lg bg-emerald-600 text-white font-semibold hover:bg-emerald-700">Submit</button>
							</div>
						</div>
					)}
				</div>
			</div>
		</div>
	)
}


