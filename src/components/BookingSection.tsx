import { useEffect, useState, type FormEvent } from 'react';
import { SERVICES } from '../data/services';
import { getMinBookingDate, submitBooking, type BookingErrors } from '../lib/booking';
import SectionEyebrow from './SectionEyebrow';

interface BookingSectionProps {
  selectedService?: string;
}

export default function BookingSection({ selectedService = '' }: BookingSectionProps) {
  const minDate = getMinBookingDate();

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [vehicleModel, setVehicleModel] = useState('');
  const [service, setService] = useState(selectedService);
  const [preferredDate, setPreferredDate] = useState(minDate);
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState(''); // Honeypot

  const [errors, setErrors] = useState<BookingErrors>({});
  const [statusMessage, setStatusMessage] = useState('');
  const [statusKind, setStatusKind] = useState<'idle' | 'error' | 'demo'>('idle');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (selectedService) {
      setService(selectedService);
    }
  }, [selectedService]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    const result = await submitBooking({
      fullName,
      phone,
      email,
      vehicleModel,
      service,
      preferredDate,
      message,
      website
    });
    setSubmitting(false);

    if (!result.ok) {
      setErrors(result.errors ?? {});
      setStatusMessage(result.message);
      setStatusKind('error');
      return;
    }

    setErrors({});
    setStatusMessage(result.message);
    setStatusKind('demo');
  };

  const inputBaseClass =
    'w-full min-h-[48px] border bg-[#17191B] px-4 py-3 text-[16px] text-[#F5F2EC] placeholder:text-[#A5A5A0] focus:border-[#C6A878] focus:outline-none';

  return (
    <section id="booking" className="studio-section bg-[#090A0B]">
      <div className="mx-auto max-w-[1280px] px-4 md:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionEyebrow label="RESERVE A BAY" />
            <h2 className="section-heading text-[#F5F2EC] mb-6">
              YOUR VEHICLE DESERVES THE BEST.
            </h2>
            <p className="text-[17px] leading-[1.6] text-[#A5A5A0] mb-8">
              Share your vehicle details and preferred window. Every commission begins with a private clearcoat and trim inspection inside our climate-controlled studio.
            </p>

            <div className="border-t border-[rgba(255,255,255,0.10)] pt-6 space-y-4">
              <div>
                <span className="block font-mono-data text-[14px] uppercase text-[#C6A878] mb-1">
                  Studio Desk
                </span>
                <span className="font-mono-data text-[15px] text-[#F5F2EC]">
                  +91 00000 00000
                </span>
              </div>
              <div>
                <span className="block font-mono-data text-[14px] uppercase text-[#C6A878] mb-1">
                  Studio Email
                </span>
                <span className="font-mono-data text-[15px] text-[#F5F2EC]">
                  hello@velocityautostudio.example
                </span>
              </div>
              <div>
                <span className="block font-mono-data text-[14px] uppercase text-[#C6A878] mb-1">
                  Hours
                </span>
                <span className="font-mono-data text-[15px] text-[#A5A5A0]">
                  Mon to Sat, 09:00 to 19:00
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="border border-[rgba(255,255,255,0.10)] bg-[#111315] p-6 md:p-8 space-y-5"
            >
              {/* Honeypot */}
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="booking-website">Website</label>
                <input
                  id="booking-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={e => setWebsite(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="booking-name"
                    className="mb-2 block font-mono-data text-[14px] uppercase text-[#F5F2EC]"
                  >
                    Full Name
                  </label>
                  <input
                    id="booking-name"
                    name="fullName"
                    type="text"
                    required
                    value={fullName}
                    onChange={e => setFullName(e.target.value)}
                    placeholder="e.g. Aarav Mehta"
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={errors.fullName ? 'error-fullName' : undefined}
                    className={`${inputBaseClass} ${
                      errors.fullName ? 'border-[#C65D32]' : 'border-[rgba(255,255,255,0.14)]'
                    }`}
                  />
                  {errors.fullName && (
                    <p id="error-fullName" className="mt-1.5 font-mono-data text-[14px] text-[#E59876]">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="booking-phone"
                    className="mb-2 block font-mono-data text-[14px] uppercase text-[#F5F2EC]"
                  >
                    Phone Number
                  </label>
                  <input
                    id="booking-phone"
                    name="phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={e => setPhone(e.target.value)}
                    placeholder="+91 00000 00000"
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'error-phone' : undefined}
                    className={`${inputBaseClass} font-mono-data ${
                      errors.phone ? 'border-[#C65D32]' : 'border-[rgba(255,255,255,0.14)]'
                    }`}
                  />
                  {errors.phone && (
                    <p id="error-phone" className="mt-1.5 font-mono-data text-[14px] text-[#E59876]">
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="booking-email"
                    className="mb-2 block font-mono-data text-[14px] uppercase text-[#F5F2EC]"
                  >
                    Email
                  </label>
                  <input
                    id="booking-email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="owner@domain.example"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                    className={`${inputBaseClass} ${
                      errors.email ? 'border-[#C65D32]' : 'border-[rgba(255,255,255,0.14)]'
                    }`}
                  />
                  {errors.email && (
                    <p id="error-email" className="mt-1.5 font-mono-data text-[14px] text-[#E59876]">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="booking-vehicle"
                    className="mb-2 block font-mono-data text-[14px] uppercase text-[#F5F2EC]"
                  >
                    Vehicle Model
                  </label>
                  <input
                    id="booking-vehicle"
                    name="vehicleModel"
                    type="text"
                    required
                    value={vehicleModel}
                    onChange={e => setVehicleModel(e.target.value)}
                    placeholder="e.g. 2025 Porsche 911 GT3"
                    aria-invalid={Boolean(errors.vehicleModel)}
                    aria-describedby={errors.vehicleModel ? 'error-vehicleModel' : undefined}
                    className={`${inputBaseClass} ${
                      errors.vehicleModel ? 'border-[#C65D32]' : 'border-[rgba(255,255,255,0.14)]'
                    }`}
                  />
                  {errors.vehicleModel && (
                    <p id="error-vehicleModel" className="mt-1.5 font-mono-data text-[14px] text-[#E59876]">
                      {errors.vehicleModel}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="booking-service"
                    className="mb-2 block font-mono-data text-[14px] uppercase text-[#F5F2EC]"
                  >
                    Service Required
                  </label>
                  <select
                    id="booking-service"
                    name="service"
                    required
                    value={service}
                    onChange={e => setService(e.target.value)}
                    aria-invalid={Boolean(errors.service)}
                    aria-describedby={errors.service ? 'error-service' : undefined}
                    className={`${inputBaseClass} ${
                      errors.service ? 'border-[#C65D32]' : 'border-[rgba(255,255,255,0.14)]'
                    }`}
                  >
                    <option value="">Select a service</option>
                    {SERVICES.map(item => (
                      <option key={item.id} value={item.title}>
                        {item.title}
                      </option>
                    ))}
                  </select>
                  {errors.service && (
                    <p id="error-service" className="mt-1.5 font-mono-data text-[14px] text-[#E59876]">
                      {errors.service}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="booking-date"
                    className="mb-2 block font-mono-data text-[14px] uppercase text-[#F5F2EC]"
                  >
                    Preferred Date
                  </label>
                  <input
                    id="booking-date"
                    name="preferredDate"
                    type="date"
                    required
                    min={minDate}
                    value={preferredDate}
                    onChange={e => setPreferredDate(e.target.value)}
                    aria-invalid={Boolean(errors.preferredDate)}
                    aria-describedby={errors.preferredDate ? 'error-preferredDate' : undefined}
                    className={`${inputBaseClass} font-mono-data ${
                      errors.preferredDate ? 'border-[#C65D32]' : 'border-[rgba(255,255,255,0.14)]'
                    }`}
                  />
                  {errors.preferredDate && (
                    <p id="error-preferredDate" className="mt-1.5 font-mono-data text-[14px] text-[#E59876]">
                      {errors.preferredDate}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="booking-message"
                  className="mb-2 block font-mono-data text-[14px] uppercase text-[#F5F2EC]"
                >
                  Additional Message
                </label>
                <textarea
                  id="booking-message"
                  name="message"
                  rows={4}
                  value={message}
                  onChange={e => setMessage(e.target.value)}
                  placeholder="Share paint color, PPF coverage preferences, or existing swirl concerns."
                  className={`${inputBaseClass} min-h-[116px] border-[rgba(255,255,255,0.14)]`}
                />
              </div>

              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between pt-2">
                <button type="submit" disabled={submitting} className="btn-ember w-full sm:w-auto">
                  {submitting ? 'Checking Request...' : 'Request Studio Slot'}
                </button>

                <div role="status" aria-live="polite" className="min-h-[24px]">
                  {statusKind !== 'idle' && (
                    <p
                      className={`font-mono-data text-[14px] ${
                        statusKind === 'error' ? 'text-[#E59876]' : 'text-[#C6A878]'
                      }`}
                    >
                      {statusMessage}
                    </p>
                  )}
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
