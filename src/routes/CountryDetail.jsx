import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Compass, LoaderCircle, Map, Sparkles } from "lucide-react";
import { generateTravelPlan } from "../services/aiTravelservice.js";
import TravelPreferencesForm from "../components/TravelPreferencesFrom.jsx";
import AttractionsMap from "../components/AttractionsMap.jsx";
import DestinationPhoto from "../components/trip/DestinationPhoto.jsx";
import TripOverview from "../components/trip/TripOverview.jsx";

export const Route = createFileRoute("/CountryDetail")({
  validateSearch: (search) => ({
    destination:
      typeof search.destination === "string" ? search.destination : "",
    date: typeof search.date === "string" ? search.date : "",
    travelers: typeof search.travelers === "string" ? search.travelers : "2",
  }),
  component: RouteComponent,
});

function RouteComponent() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [travelPlan, setTravelPlan] = useState(null);
  const [partialPlan, setPartialPlan] = useState(null);
  const { destination, date, travelers } = Route.useSearch();

  const handleGenerate = async (preferences) => {
    try {
      setLoading(true);
      setError("");
      setTravelPlan(null);
      setPartialPlan(null);
      const plan = await generateTravelPlan(preferences, (partial) => {
        setPartialPlan({
          ...partial,
          famous_spots: (partial.famous_spots ?? []).map((spot, index) => ({
              ...spot,
              id: index + 1,
            })),
        });
      });
      setTravelPlan(plan);
      setPartialPlan(null);
    } catch (err) {
      setError(err.message || "Unable to generate your travel plan.");
      setPartialPlan(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#f6f3ed] pb-16 text-[#26342e]">
      <header className="bg-[#334941] px-5 pb-10 pt-32 text-white sm:px-8 sm:pb-12">
        <div className="mx-auto max-w-[1440px]">
          <Link
            className="mb-7 inline-flex items-center gap-2 text-sm text-white/80 no-underline transition-colors hover:text-[#f3bd77] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f3bd77]"
            to="/"
          >
            <ArrowLeft aria-hidden="true" size={17} />
            Back to Holiday
          </Link>
          <p className="mb-2 mt-0 text-xs font-bold tracking-[0.2em] text-[#f3bd77]">
            YOUR NEXT ESCAPE
          </p>
          <h1 className="m-0 max-w-3xl font-serif text-[clamp(2.5rem,6vw,4.4rem)] font-normal leading-[1.05] tracking-[-0.045em]">
            Build a trip that feels like yours
          </h1>
          <p className="mb-0 mt-4 max-w-2xl text-base leading-7 text-white/75">
            Share a few details and get a thoughtful day-by-day guide, famous places on a map, and a budget tailored to your plans.
          </p>
        </div>
      </header>

      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-start gap-6 px-4 pt-7 sm:px-6 lg:grid-cols-[minmax(310px,390px)_minmax(0,1fr)] lg:gap-7 lg:px-8 lg:pt-9">
        <aside className="lg:sticky lg:top-6">
          <TravelPreferencesForm
            key={`${destination}:${date}:${travelers}`}
            destination={destination}
            date={date}
            travelers={travelers}
            onGenerate={handleGenerate}
            loading={loading}
          />
          {error && (
            <div role="alert" className="mt-4 rounded-xl border border-red-200 bg-red-50 p-4 text-sm leading-6 text-red-700">
              {error}
            </div>
          )}
        </aside>

        <section aria-live="polite" className="min-w-0">
          {travelPlan ? (
            <TripOverview plan={travelPlan} />
          ) : loading ? (
            partialPlan?.trip ? (
              <div className="space-y-5 rounded-2xl border border-[#e8e8e1] bg-white p-5 shadow-sm sm:p-6">
                <div className="relative overflow-hidden rounded-xl bg-[#334941] p-6 text-white">
                  <DestinationPhoto
                    query={partialPlan.trip.destination_image_query || `${partialPlan.trip.destination} landmark`}
                    destination={partialPlan.trip.destination}
                  />
                  <div className="relative z-10">
                    <p className="m-0 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-white/80">
                      <LoaderCircle size={15} className="animate-spin" aria-hidden="true" />
                      {partialPlan.famous_spots?.length
                        ? "Map is ready · Guide is still generating"
                        : "Finding your destination photo and famous places"}
                    </p>
                    <h2 className="mb-0 mt-3 font-serif text-3xl font-semibold">
                      {partialPlan.trip.destination || "Your destination"}
                    </h2>
                  </div>
                </div>
                {partialPlan.famous_spots?.length ? (
                  <AttractionsMap
                    attractions={partialPlan.famous_spots}
                    destination={partialPlan.trip.destination}
                  />
                ) : (
                  <p className="m-0 text-center text-sm text-[#777c75]">
                    Adding your itinerary, stays, and travel details…
                  </p>
                )}
              </div>
            ) : (
              <div role="status" className="flex min-h-[360px] flex-col items-center justify-center rounded-2xl border border-[#e8e8e1] bg-white px-6 text-center shadow-sm sm:min-h-[460px]">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#edf1e8] text-[#657c5b]">
                  <LoaderCircle size={26} className="animate-spin" aria-hidden="true" />
                </span>
                <h2 className="mb-0 mt-5 font-serif text-2xl font-semibold text-[#26342e]">
                  Putting your guide together
                </h2>
                <p className="mb-0 mt-2 max-w-sm text-sm leading-6 text-[#777c75]">
                  Starting with your destination map, then building the day-by-day guide.
                </p>
              </div>
            )
          ) : (
            <div className="overflow-hidden rounded-2xl border border-[#e8e8e1] bg-white shadow-sm">
              <div className="relative flex min-h-[320px] flex-col justify-end overflow-hidden bg-[#e9eee5] p-6 sm:min-h-[390px] sm:p-8">
                <div className="absolute inset-0 opacity-50" aria-hidden="true">
                  <div className="absolute -left-12 top-10 h-64 w-64 rounded-full border border-[#bdc9b6]" />
                  <div className="absolute left-10 top-20 h-64 w-64 rounded-full border border-[#bdc9b6]" />
                  <div className="absolute right-[-30px] top-[-60px] h-72 w-72 rounded-full border border-[#bdc9b6]" />
                  <div className="absolute right-1/4 top-12 h-48 w-48 rounded-full border border-[#bdc9b6]" />
                  <span className="absolute left-[28%] top-[30%] h-3 w-3 rounded-full bg-[#829779]" />
                  <span className="absolute left-[63%] top-[22%] h-3 w-3 rounded-full bg-[#829779]" />
                  <span className="absolute left-[76%] top-[55%] h-3 w-3 rounded-full bg-[#829779]" />
                </div>
                <div className="relative max-w-xl">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[#657c5b] shadow-sm">
                    <Map size={23} aria-hidden="true" />
                  </span>
                  <p className="mb-2 mt-5 text-xs font-bold uppercase tracking-[0.17em] text-[#829779]">
                    Your guide will appear here
                  </p>
                  <h2 className="m-0 font-serif text-3xl font-semibold text-[#26342e] sm:text-4xl">
                    The details make the journey
                  </h2>
                  <p className="mb-0 mt-3 max-w-lg text-sm leading-6 text-[#687269]">
                    Add your dates, travel style, interests, and needs. Your guide will bring together daily plans, useful local details, and places worth finding on the map.
                  </p>
                </div>
              </div>
              <div className="grid gap-4 p-5 sm:grid-cols-3 sm:p-6">
                {[
                  [Compass, "Day-by-day", "A schedule with local times and practical stops."],
                  [Map, "Places on a map", "Famous sights with visit tips and locations."],
                  [Sparkles, "Made for you", "Suggestions shaped by your style and needs."],
                ].map(([Icon, title, description]) => (
                  <div key={title} className="rounded-xl bg-[#f7f8f5] p-4">
                    <Icon size={19} className="text-[#829779]" aria-hidden="true" />
                    <h3 className="mb-0 mt-3 text-sm font-semibold text-[#30352e]">{title}</h3>
                    <p className="mb-0 mt-1 text-xs leading-5 text-[#777c75]">{description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
