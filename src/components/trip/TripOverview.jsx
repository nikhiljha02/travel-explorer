import { useEffect, useState } from "react";
import {
  BadgeCheck,
  CalendarDays,
  Clock3,
  Compass,
  Hotel,
  Lightbulb,
  MapPin,
  Plane,
  Route as RouteIcon,
  UsersRound,
  Wallet,
} from "lucide-react";
import AttractionsMap from "../AttractionsMap.jsx";
import DestinationPhoto from "./DestinationPhoto.jsx";

const budgetRows = [
  ["Flights", "flights"],
  ["Hotels", "hotels"],
  ["Food", "food"],
  ["Intercity transport", "intercity_transport"],
  ["Local transport", "local_transport"],
  ["Sightseeing", "sightseeing"],
  ["Visa and fees", "visa_and_fees"],
  ["Insurance and miscellaneous", "insurance_and_miscellaneous"],
  ["Shopping and emergency", "shopping_and_emergency"],
];

const safeDate = (date) => {
  if (!date) return "Date to be confirmed";
  const value = new Date(`${date}T00:00:00`);
  return Number.isNaN(value.getTime())
    ? date
    : value.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      });
};

const SectionHeading = ({ icon: Icon, eyebrow, title, light = false }) => (
  <div className="mb-5 flex items-start gap-3">
    <span className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${light ? "bg-white/10 text-[#d6ba91]" : "bg-[#edf1e8] text-[#657c5b]"}`}>
      <Icon size={19} aria-hidden="true" />
    </span>
    <div>
      <p className={`m-0 text-[0.68rem] font-bold uppercase tracking-[0.15em] ${light ? "text-[#d6ba91]" : "text-[#829779]"}`}>
        {eyebrow}
      </p>
      <h2 className={`m-0 mt-1 font-serif text-2xl font-semibold ${light ? "text-white" : "text-[#26342e]"}`}>
        {title}
      </h2>
    </div>
  </div>
);

function TripOverview({ plan }) {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 30_000);
    return () => window.clearInterval(timer);
  }, []);

  if (!plan) return null;

  const trip = plan.trip ?? {};
  const budget = plan.budget_breakdown ?? {};
  const route = Array.isArray(plan.route) ? plan.route : [];
  const itinerary = Array.isArray(plan.itinerary) ? plan.itinerary : [];
  const hotels = Array.isArray(plan.hotels) ? plan.hotels : [];
  const attractions = Array.isArray(plan.famous_spots)
    ? plan.famous_spots.map((spot, index) => ({ ...spot, id: index + 1 }))
    : [];
  const timeZone = trip.destination_time_zone || Intl.DateTimeFormat().resolvedOptions().timeZone;
  const formattedTime = (() => {
    try {
      return new Intl.DateTimeFormat("en-IN", {
        hour: "numeric",
        minute: "2-digit",
        timeZoneName: "short",
        timeZone,
      }).format(now);
    } catch {
      return new Intl.DateTimeFormat("en-IN", {
        hour: "numeric",
        minute: "2-digit",
      }).format(now);
    }
  })();

  const formatCurrency = (amount) => {
    try {
      return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: trip.currency || "INR",
        maximumFractionDigits: 0,
      }).format(Number(amount) || 0);
    } catch {
      return `${trip.currency || "INR"} ${Number(amount) || 0}`;
    }
  };

  const calculatedTotal = budgetRows.reduce(
    (total, [, key]) => total + (Number(budget[key]) || 0),
    0,
  );
  const totalBudget = Number(trip.total_budget) || 0;
  const remainingBudget = totalBudget - calculatedTotal;
  const budgetPercentage =
    totalBudget > 0 ? Math.min((calculatedTotal / totalBudget) * 100, 100) : 0;
  const flight = plan.flights ?? {};
  const transport = plan.transport ?? {};
  const preferences = plan.preferences ?? {};
  const bookingStatus = plan.booking_status ?? {};
  const tips = Array.isArray(plan.travel_tips) ? plan.travel_tips : [];
  const assumptions = Array.isArray(plan.assumptions) ? plan.assumptions : [];

  return (
    <div className="space-y-6">
      <header className="relative overflow-hidden rounded-2xl bg-[#334941] p-6 text-white sm:p-8">
        <DestinationPhoto
          query={trip.destination_image_query || `${trip.destination} iconic landmark`}
          destination={trip.destination}
        />
        <div className="relative z-10">
          <div className="flex flex-wrap items-start justify-between gap-5">
          <div>
            <p className="m-0 text-xs font-bold uppercase tracking-[0.18em] text-[#d6ba91]">
              Your personalized tour guide
            </p>
            <h1 className="m-0 mt-3 font-serif text-4xl font-semibold tracking-tight sm:text-5xl">
              {trip.destination || "Your trip"}
            </h1>
            <p className="mb-0 mt-3 text-sm text-white/75">
              {safeDate(trip.suggested_start_date)} — {safeDate(trip.suggested_end_date)}
            </p>
          </div>

          <div className="min-w-48 rounded-xl border border-white/15 bg-white/10 px-4 py-3">
            <p className="m-0 flex items-center gap-2 text-xs font-medium text-white/70">
              <Clock3 size={15} aria-hidden="true" /> Current local time
            </p>
            <p className="mb-0 mt-1 text-xl font-semibold" aria-live="off">
              {formattedTime}
            </p>
            <p className="m-0 mt-1 max-w-52 truncate text-xs text-white/60" title={timeZone}>
              {timeZone}
            </p>
          </div>
          </div>

          <div className="mt-7 grid grid-cols-2 gap-3 border-t border-white/15 pt-5 sm:grid-cols-4">
          {[
            [CalendarDays, `${trip.duration_days ?? "—"} days`, `${trip.duration_nights ?? "—"} nights`],
            [UsersRound, `${trip.travellers ?? "—"} travellers`, "Travel party"],
            [RouteIcon, `${route.length} stops`, "Planned route"],
            [Wallet, formatCurrency(totalBudget), "Your budget"],
          ].map(([Icon, value, label]) => (
            <div key={label} className="flex items-center gap-3">
              <Icon className="shrink-0 text-[#d6ba91]" size={19} aria-hidden="true" />
              <div className="min-w-0">
                <p className="m-0 truncate text-sm font-semibold">{value}</p>
                <p className="m-0 mt-0.5 text-xs text-white/60">{label}</p>
              </div>
            </div>
          ))}
          </div>
        </div>
      </header>

      {route.length > 0 && (
        <section className="rounded-2xl border border-[#e9e9e4] bg-white p-5 sm:p-6">
          <SectionHeading icon={RouteIcon} eyebrow="At a glance" title="Your route" />
          <div className="flex gap-3 overflow-x-auto pb-1">
            {route.map((stop, index) => (
              <div
                key={`${stop.city}-${index}`}
                className="min-w-36 flex-1 rounded-xl bg-[#f5f6f2] p-4"
              >
                <span className="text-xs font-bold uppercase tracking-wider text-[#829779]">
                  Stop {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mb-0 mt-2 font-serif text-xl font-semibold text-[#30352e]">
                  {stop.city}
                </h3>
                <p className="m-0 mt-1 text-xs text-[#777c75]">{stop.nights} nights</p>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="rounded-2xl border border-[#e9e9e4] bg-white p-5 sm:p-6">
        <SectionHeading icon={MapPin} eyebrow="Explore the destination" title="Famous places to visit" />
        <p className="-mt-2 mb-5 text-sm leading-6 text-[#777c75]">
          Select a numbered place to focus it on the map. Suggested visiting times and durations are planning guidance.
        </p>
        <AttractionsMap attractions={attractions} destination={trip.destination} />
      </section>

      <section className="rounded-2xl border border-[#e9e9e4] bg-white p-5 sm:p-6">
        <SectionHeading icon={CalendarDays} eyebrow="Day by day" title="Your itinerary" />
        {itinerary.length === 0 ? (
          <p className="m-0 text-sm text-[#777c75]">No day-by-day itinerary was returned.</p>
        ) : (
          <div className="space-y-4">
            {itinerary.map((day, index) => (
              <article key={`${day.day}-${day.date}-${index}`} className="rounded-xl bg-[#f7f8f5] p-4 sm:p-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#e7e9e2] pb-3">
                  <h3 className="m-0 font-serif text-xl font-semibold text-[#30352e]">
                    Day {day.day ?? index + 1} <span className="font-sans text-sm font-normal text-[#777c75]">· {day.city}</span>
                  </h3>
                  <span className="text-sm text-[#777c75]">{safeDate(day.date)}</span>
                </div>
                <div className="mt-4 space-y-4">
                  {(Array.isArray(day.activities) ? day.activities : []).map((activity, activityIndex) => {
                    const item = typeof activity === "string"
                      ? { title: activity, time: "", description: "", location: "", category: "", duration: "", estimated_cost: null }
                      : activity;
                    return (
                      <div key={`${item.title}-${activityIndex}`} className="relative pl-5">
                        <span className="absolute left-0 top-1.5 h-2.5 w-2.5 rounded-full bg-[#829779]" />
                        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                          <h4 className="m-0 text-sm font-semibold text-[#30352e]">{item.title}</h4>
                          {item.time && <span className="text-xs font-semibold text-[#657c5b]">{item.time}</span>}
                        </div>
                        {item.description && <p className="mb-0 mt-1 text-sm leading-6 text-[#626a61]">{item.description}</p>}
                        {(item.location || item.duration || item.category || Number(item.estimated_cost) > 0) && (
                          <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs text-[#777c75]">
                            {item.location && <span className="inline-flex items-center gap-1"><MapPin size={13} />{item.location}</span>}
                            {item.duration && <span>{item.duration}</span>}
                            {item.category && <span>{item.category}</span>}
                            {Number(item.estimated_cost) > 0 && <span>{formatCurrency(item.estimated_cost)}</span>}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="grid gap-6 xl:grid-cols-2">
        <div className="rounded-2xl border border-[#e9e9e4] bg-white p-5 sm:p-6">
          <SectionHeading icon={Plane} eyebrow="Getting there" title="Flights & transport" />
          {flight.outbound && (
            <div className="rounded-xl bg-[#f7f8f5] p-4">
              <p className="m-0 text-xs font-bold uppercase tracking-wider text-[#829779]">Outbound</p>
              <p className="mb-0 mt-2 text-sm font-semibold text-[#30352e]">
                {flight.outbound.from} <span className="px-1 text-[#829779]">→</span> {flight.outbound.to}
              </p>
              <p className="m-0 mt-1 text-xs text-[#777c75]">
                {flight.outbound.airport_codes?.join(" · ")} · {flight.outbound.type}
              </p>
            </div>
          )}
          {flight.return && (
            <div className="mt-3 rounded-xl bg-[#f7f8f5] p-4">
              <p className="m-0 text-xs font-bold uppercase tracking-wider text-[#829779]">Return</p>
              <p className="mb-0 mt-2 text-sm font-semibold text-[#30352e]">
                {flight.return.from} <span className="px-1 text-[#829779]">→</span> {flight.return.to}
              </p>
              <p className="m-0 mt-1 text-xs text-[#777c75]">
                {flight.return.airport_codes?.join(" · ")} · {flight.return.type}
              </p>
            </div>
          )}
          {Array.isArray(transport.intercity) && transport.intercity.length > 0 && (
            <div className="mt-4">
              <h3 className="mb-2 mt-0 text-sm font-semibold text-[#30352e]">Between cities</h3>
              <ul className="m-0 space-y-2 p-0 text-sm text-[#626a61]">
                {transport.intercity.map((leg, index) => (
                  <li key={`${leg.from}-${leg.to}-${index}`} className="list-none">
                    {leg.from} → {leg.to} · {leg.mode} · {formatCurrency(leg.estimated_cost)}
                  </li>
                ))}
              </ul>
            </div>
          )}
          {transport.local_transport && (
            <div className="mt-4 border-t border-[#eceee8] pt-4 text-sm text-[#626a61]">
              <p className="m-0"><strong className="text-[#30352e]">Getting around:</strong> {transport.local_transport.mode?.join(", ")}</p>
              <p className="m-0 mt-1">Estimated local transport: {formatCurrency(transport.local_transport.estimated_cost)}</p>
            </div>
          )}
          {flight.estimated_cost_for_two != null && (
            <p className="mb-0 mt-4 text-xs text-[#777c75]">Estimated flights for two: {formatCurrency(flight.estimated_cost_for_two)}</p>
          )}
        </div>

        <div className="rounded-2xl border border-[#e9e9e4] bg-white p-5 sm:p-6">
          <SectionHeading icon={Hotel} eyebrow="Where to stay" title="Hotel plan" />
          <div className="space-y-3">
            {hotels.map((hotel, index) => (
              <article key={`${hotel.city}-${index}`} className="rounded-xl bg-[#f7f8f5] p-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="m-0 text-sm font-semibold text-[#30352e]">{hotel.city}</h3>
                  <span className="text-xs text-[#777c75]">{hotel.nights} nights</span>
                </div>
                <p className="mb-0 mt-2 text-sm text-[#626a61]">{hotel.hotel_type}</p>
                {hotel.preferred_areas?.length > 0 && (
                  <p className="mb-0 mt-1 text-xs text-[#777c75]">Good areas: {hotel.preferred_areas.join(", ")}</p>
                )}
                <p className="mb-0 mt-2 text-sm font-medium text-[#657c5b]">Estimated {formatCurrency(hotel.estimated_cost)}</p>
              </article>
            ))}
          </div>
          <div className="mt-5 border-t border-[#eceee8] pt-4">
            <h3 className="mb-3 mt-0 text-sm font-semibold text-[#30352e]">Booking checklist</h3>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs text-[#626a61]">
              {Object.entries(bookingStatus).map(([key, status]) => (
                <p key={key} className="m-0 flex items-center gap-2 capitalize">
                  <BadgeCheck size={15} className="shrink-0 text-[#829779]" aria-hidden="true" />
                  {key.replaceAll("_", " ")}: {status}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="rounded-2xl bg-[#334941] p-5 text-white sm:p-6">
        <SectionHeading icon={Wallet} eyebrow="Plan your spending" title="Budget breakdown" light />
        <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_0.85fr]">
          <div className="space-y-3">
            {budgetRows.map(([label, key]) => (
              <div key={key} className="flex items-center justify-between gap-3 border-b border-white/10 pb-2 text-sm">
                <span className="text-white/75">{label}</span>
                <span className="font-medium">{formatCurrency(budget[key])}</span>
              </div>
            ))}
          </div>
          <div className="rounded-xl bg-white/10 p-4 sm:p-5">
            <p className="m-0 text-sm text-white/70">Estimated trip cost</p>
            <p className="mb-0 mt-1 text-3xl font-semibold">{formatCurrency(calculatedTotal)}</p>
            <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/20">
              <div className="h-full rounded-full bg-[#c4d5a9]" style={{ width: `${budgetPercentage}%` }} />
            </div>
            <div className="mt-3 flex justify-between gap-2 text-xs text-white/75">
              <span>{budgetPercentage.toFixed(1)}% used</span>
              <span>Budget {formatCurrency(totalBudget)}</span>
            </div>
            <p className="mb-0 mt-4 text-sm text-white/85">{remainingBudget >= 0 ? "Estimated remaining" : "Over budget by"} {formatCurrency(Math.abs(remainingBudget))}</p>
            <p className="mb-0 mt-4 text-xs leading-5 text-white/60">AI estimates only. Prices, schedules, availability, and bookings are not live or confirmed.</p>
          </div>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-[#e9e9e4] bg-white p-5 sm:p-6">
          <SectionHeading icon={Lightbulb} eyebrow="Before you go" title="Local tips" />
          <ul className="m-0 space-y-3 p-0">
            {tips.map((tip, index) => (
              <li key={index} className="list-none border-b border-[#eff0eb] pb-3 text-sm leading-6 text-[#626a61] last:border-0 last:pb-0">{tip}</li>
            ))}
          </ul>
          {(preferences.travel_style || preferences.interests || preferences.special_requirements) && (
            <div className="mt-5 rounded-xl bg-[#f5f6f2] p-4 text-xs leading-5 text-[#626a61]">
              <p className="m-0 font-semibold text-[#30352e]">Personalized around</p>
              {preferences.travel_style && <p className="m-0 mt-1">Style: {preferences.travel_style}</p>}
              {preferences.interests && <p className="m-0 mt-1">Interests: {preferences.interests}</p>}
              {preferences.special_requirements && <p className="m-0 mt-1">Needs: {preferences.special_requirements}</p>}
            </div>
          )}
        </div>

        <div className="rounded-2xl border border-[#e9e9e4] bg-white p-5 sm:p-6">
          <SectionHeading icon={Compass} eyebrow="Planning notes" title="Assumptions & departure" />
          {trip.departure_airport && <p className="mb-4 mt-0 text-sm text-[#626a61]">Starting from <strong className="text-[#30352e]">{trip.departure_airport}</strong></p>}
          <ul className="m-0 space-y-3 p-0">
            {assumptions.map((assumption, index) => (
              <li key={index} className="list-none border-b border-[#eff0eb] pb-3 text-sm leading-6 text-[#626a61] last:border-0 last:pb-0">{assumption}</li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}

export default TripOverview;
