import { useState } from "react";
import { LoaderCircle } from "lucide-react";

function TravelPreferencesForm({
  destination = "",
  date = "",
  travelers = "2",
  onGenerate,
  loading = false,
}) {
  const [travelDate, setTravelDate] = useState(date);
  const [tripDestination, setTripDestination] = useState(destination);
  const [tripTravelers, setTripTravelers] = useState(Number(travelers) || 2);
  const [form, setForm] = useState({
    departure_airport: "Jaipur",
    duration_days: 7,
    total_budget: 250000,
    currency: "INR",
    hotel_type: "Budget 3-star",
    travel_style: "Sightseeing, shopping and food",
    interests: "",
    special_requirements: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: ["duration_days", "total_budget"].includes(name)
        ? Number(value)
        : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!tripDestination.trim() || !travelDate || !form.departure_airport.trim()) {
      return;
    }

    const startDate = new Date(`${travelDate}T00:00:00`);
    const endDate = new Date(startDate);

    endDate.setDate(endDate.getDate() + form.duration_days - 1);

    const formatDate = (value) => {
      const year = value.getFullYear();
      const month = String(value.getMonth() + 1).padStart(2, "0");
      const day = String(value.getDate()).padStart(2, "0");

      return `${year}-${month}-${day}`;
    };

    const preferences = {
      destination: tripDestination.trim(),
      travellers: tripTravelers,
      duration_days: form.duration_days,
      duration_nights: form.duration_days - 1,
      travel_month: startDate.toLocaleDateString("en-IN", {
        month: "long",
        year: "numeric",
      }),
      suggested_start_date: travelDate,
      suggested_end_date: formatDate(endDate),
      departure_airport: form.departure_airport.trim(),
      currency: form.currency,
      total_budget: form.total_budget,
      hotel_type: form.hotel_type,
      travel_style: form.travel_style,
      interests: form.interests.trim(),
      special_requirements: form.special_requirements.trim(),
      budget_for_two: tripTravelers === 2,
    };

    onGenerate(preferences);
  };

  const inputClass =
    "w-full rounded-xl border border-[#e5e7e1] bg-[#fafaf8] px-4 py-3 text-sm text-[#30352e] outline-none transition focus:border-[#829779] focus:ring-2 focus:ring-[#829779]/15";

  const labelClass = "text-sm font-semibold text-[#30352e]";

  return (
    <section className="w-full rounded-2xl border border-[#e9e9e4] bg-white p-5 shadow-sm sm:p-7">
      {/* Heading */}
      <div className="mb-8">
        <span className="text-xs font-bold tracking-[2px] text-[#71856b]">
          YOUR NEXT ADVENTURE
        </span>

        <h2 className="mt-3 font-serif text-3xl text-[#20251f]">
          Plan your dream trip
        </h2>

        <p className="mt-2 max-w-xl text-sm leading-7 text-[#777c75]">
          Tell us what you're looking for. Our AI will create a travel plan
          around your preferences and budget.
        </p>
      </div>

      {/* Selected search details */}
      <div className="mb-7 flex flex-wrap gap-3 rounded-xl bg-[#f6f7f3] p-4 text-sm text-[#59665f]">
        <span>Personalize your trip in a few steps</span>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div className="flex flex-col gap-2 sm:col-span-2">
            <label htmlFor="destination" className={labelClass}>
              Where would you like to go?
            </label>
            <input
              id="destination"
              name="destination"
              type="text"
              placeholder="e.g. Kyoto, Japan"
              value={tripDestination}
              onChange={(e) => setTripDestination(e.target.value)}
              className={inputClass}
              required
            />
          </div>

          {/* Travel start date */}
          <div className="flex flex-col gap-2">
            <label htmlFor="travel_start_date" className={labelClass}>
              Travel start date
            </label>

            <input
              id="travel_start_date"
              name="travel_start_date"
              type="date"
              value={travelDate}
              onChange={(e) => setTravelDate(e.target.value)}
              className={inputClass}
              required
            />
          </div>

          {/* Departure */}
          <div className="flex flex-col gap-2">
            <label htmlFor="departure_airport" className={labelClass}>
              Departure city / airport
            </label>

            <input
              id="departure_airport"
              name="departure_airport"
              type="text"
              placeholder="e.g. Jaipur"
              value={form.departure_airport}
              onChange={handleChange}
              className={inputClass}
              required
            />
          </div>

          {/* Duration */}
          <div className="flex flex-col gap-2">
            <label htmlFor="duration_days" className={labelClass}>
              Trip duration (days)
            </label>

            <input
              id="duration_days"
              name="duration_days"
              type="number"
              min="2"
              max="30"
              value={form.duration_days}
              onChange={handleChange}
              className={inputClass}
              required
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="travellers" className={labelClass}>
              Travellers
            </label>
            <input
              id="travellers"
              name="travellers"
              type="number"
              min="1"
              max="20"
              value={tripTravelers}
              onChange={(e) => setTripTravelers(Number(e.target.value))}
              className={inputClass}
              required
            />
          </div>

          {/* Budget */}
          <div className="flex flex-col gap-2">
            <label htmlFor="total_budget" className={labelClass}>
              Total trip budget
            </label>

            <input
              id="total_budget"
              name="total_budget"
              type="number"
              min="1"
              value={form.total_budget}
              onChange={handleChange}
              className={inputClass}
              required
            />
          </div>

          {/* Currency */}
          <div className="flex flex-col gap-2">
            <label htmlFor="currency" className={labelClass}>
              Currency
            </label>

            <select
              id="currency"
              name="currency"
              value={form.currency}
              onChange={handleChange}
              className={inputClass}
            >
              <option value="INR">INR - Indian Rupee</option>
              <option value="USD">USD - US Dollar</option>
              <option value="EUR">EUR - Euro</option>
              <option value="GBP">GBP - British Pound</option>
            </select>
          </div>

          {/* Hotel */}
          <div className="flex flex-col gap-2">
            <label htmlFor="hotel_type" className={labelClass}>
              Hotel preference
            </label>

            <select
              id="hotel_type"
              name="hotel_type"
              value={form.hotel_type}
              onChange={handleChange}
              className={inputClass}
            >
              <option>Budget 3-star</option>
              <option>Comfort 4-star</option>
              <option>Luxury 5-star</option>
              <option>Hostel / Backpacker</option>
            </select>
          </div>

          {/* Travel style */}
          <div className="flex flex-col gap-2">
            <label htmlFor="travel_style" className={labelClass}>
              Travel style
            </label>

            <select
              id="travel_style"
              name="travel_style"
              value={form.travel_style}
              onChange={handleChange}
              className={inputClass}
            >
              <option>Sightseeing, shopping and food</option>
              <option>Adventure and outdoor activities</option>
              <option>Relaxation and beaches</option>
              <option>Culture, history and local experiences</option>
              <option>Nature and photography</option>
              <option>Romantic getaway</option>
            </select>
          </div>

          <div className="flex flex-col gap-2 sm:col-span-2">
            <label htmlFor="interests" className={labelClass}>
              What would you love to do?
            </label>
            <input
              id="interests"
              name="interests"
              type="text"
              placeholder="e.g. temples, street food, scenic walks"
              value={form.interests}
              onChange={handleChange}
              className={inputClass}
            />
          </div>

          <div className="flex flex-col gap-2 sm:col-span-2">
            <label htmlFor="special_requirements" className={labelClass}>
              Dietary, accessibility, or other needs
            </label>
            <textarea
              id="special_requirements"
              name="special_requirements"
              rows="3"
              placeholder="Optional details to help tailor your guide"
              value={form.special_requirements}
              onChange={handleChange}
              className={`${inputClass} resize-y`}
            />
          </div>
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          aria-busy={loading}
          className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl bg-[#657c5b] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#526849] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading && <LoaderCircle size={17} className="animate-spin" aria-hidden="true" />}
          {loading ? "Building your guide..." : "Generate my travel plan"}
        </button>
      </form>
    </section>
  );
}

export default TravelPreferencesForm;
