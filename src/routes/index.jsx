import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { ArrowUpRight, CalendarDays, MapPin, Search, UsersRound } from "lucide-react";
import DestinationCard from "../components/DestinationCard";
import Testimonials from "../components/Testimonials";

const destinations = [
    {
        name: "Bali",
        country: "Indonesia",
        flag: "🇮🇩",
        image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1000&q=85",
        imageAlt: "Balinese temple surrounded by tropical greenery",
        visitors: "12.8k",
        rating: "4.9",
    },
    {
        name: "Kyoto",
        country: "Japan",
        flag: "🇯🇵",
        image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1000&q=85",
        imageAlt: "Traditional street in Kyoto, Japan",
        visitors: "10.2k",
        rating: "4.9",
    },
    {
        name: "Amalfi Coast",
        country: "Italy",
        flag: "🇮🇹",
        image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1000&q=85",
        imageAlt: "Colorful coastal village on the Italian coast",
        visitors: "8.6k",
        rating: "4.8",
    },
    {
        name: "Santorini",
        country: "Greece",
        flag: "🇬🇷",
        image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1000&q=85",
        imageAlt: "White buildings overlooking the sea in Santorini",
        visitors: "7.9k",
        rating: "4.9",
    },
];

export const Route = createFileRoute("/")({
    component: Home,
});

function Home() {
    const navigate = useNavigate();

    function handleSearch(event) {
        event.preventDefault();

        const formData = new FormData(event.currentTarget);
        const destination = String(formData.get("destination") ?? "").trim();

        if (!destination) return;

        navigate({
            to: "/CountryDetail",
            search: {
                destination,
                date: String(formData.get("date") ?? ""),
                travelers: String(formData.get("travelers") ?? "2"),
            },
        });
    }

    return (
        <main className="text-[#17211e]">
            <section className="relative isolate flex min-h-[max(760px,100svh)] items-center overflow-hidden bg-[#334941] text-white max-[600px]:min-h-[max(850px,100svh)] max-[600px]:items-start" aria-labelledby="hero-title">
                <img
                    className="absolute inset-0 z-0 h-full w-full object-cover object-[center_54%] max-[600px]:object-[58%_center]"
                    src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=2400&q=90"
                    alt="A quiet alpine lake surrounded by mountains"
                />
                <div className="absolute inset-0 z-[1] bg-gradient-to-r from-[#0d1b17]/75 via-[#0d1b17]/48 to-[#0d1b17]/12 max-[600px]:from-[#0d1b17]/68 max-[600px]:via-[#0d1b17]/30 max-[600px]:to-transparent" aria-hidden="true" />
                <div className="absolute inset-0 z-[1] bg-gradient-to-t from-[#0d1b17]/50 via-transparent to-[#0d1b17]/20 max-[600px]:from-[#0d1b17]/60 max-[600px]:to-[#0d1b17]/25" aria-hidden="true" />

                <div className="relative z-10 mx-auto w-[87%] max-w-[1190px] pt-[138px] pb-[112px] max-[920px]:w-[90%] max-[600px]:w-[calc(100%-36px)] max-[600px]:pt-[145px]">
                    <p className="m-0 flex items-center gap-3 text-[0.72rem] font-bold tracking-[0.2em] text-[#f3bd77] max-[600px]:text-[0.63rem]">
                        <span className="h-px w-[30px] bg-current" />
                        FIND YOUR OWN WAY
                    </p>
                    <h1
                        className="mt-6 mb-[18px] max-w-[850px] text-left font-serif text-[clamp(3.6rem,7.2vw,6.7rem)] font-normal leading-[0.98] tracking-[-0.055em] text-white max-[600px]:mt-5 max-[600px]:text-[clamp(3.1rem,13vw,4.5rem)]"
                        id="hero-title"
                    >
                        The world is
                        <br />
                        <span className="text-[#f4cf9e] italic">waiting for you.</span>
                    </h1>
                    <p className="m-0 max-w-[480px] text-[clamp(1rem,1.5vw,1.15rem)] leading-[1.7] text-white/85 max-[600px]:text-[0.96rem]">Find the places that stay with you. Start planning a trip that feels like yours.</p>

                    <form
                        className="mt-[38px] grid w-full max-w-[1060px] grid-cols-[minmax(230px,1.55fr)_minmax(165px,1fr)_minmax(165px,1fr)_auto] items-center gap-y-1 rounded-2xl border border-white/55 bg-white p-[9px] text-[#25332e] shadow-[0_20px_60px_rgba(7,19,15,0.22)] max-[920px]:grid-cols-2 max-[600px]:mt-[25px] max-[600px]:grid-cols-1 max-[600px]:rounded-[13px] max-[600px]:p-2"
                        onSubmit={handleSearch}
                    >
                        <label className="block min-w-0 px-5 py-2 max-[600px]:px-3 max-[600px]:py-[11px]">
                            <span className="mb-[7px] block text-[0.69rem] font-bold uppercase tracking-[0.08em] text-[#7c8983] max-[600px]:mb-[5px] max-[600px]:text-[0.63rem]">Destination</span>
                            <span className="flex min-w-0 items-center gap-[9px] text-[#9a7560]">
                                <MapPin aria-hidden="true" size={18} />
                                <input
                                    type="search"
                                    name="destination"
                                    required
                                    className="w-full min-w-0 border-0 bg-transparent p-0 text-[0.91rem] text-[#26342e] outline-none placeholder:text-[#8d9892] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#bd8c58] max-[600px]:text-[0.86rem]"
                                    placeholder="Where do you want to go?"
                                />
                            </span>
                        </label>

                        <label className="block min-w-0 border-l border-[#e6e9e6] px-5 py-2 max-[600px]:border-l-0 max-[600px]:border-t max-[600px]:px-3 max-[600px]:py-[11px]">
                            <span className="mb-[7px] block text-[0.69rem] font-bold uppercase tracking-[0.08em] text-[#7c8983] max-[600px]:mb-[5px] max-[600px]:text-[0.63rem]">When</span>
                            <span className="flex min-w-0 items-center gap-[9px] text-[#9a7560]">
                                <CalendarDays aria-hidden="true" size={18} />
                                <input
                                    className="min-h-[22px] w-full min-w-0 border-0 bg-transparent p-0 text-[0.91rem] text-[#26342e] outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#bd8c58] max-[600px]:text-[0.86rem]"
                                    type="date"
                                    name="date"
                                    aria-label="Travel date"
                                />
                            </span>
                        </label>

                        <label className="block min-w-0 border-l border-[#e6e9e6] px-5 py-2 max-[920px]:border-l-0 max-[600px]:border-t max-[600px]:px-3 max-[600px]:py-[11px]">
                            <span className="mb-[7px] block text-[0.69rem] font-bold uppercase tracking-[0.08em] text-[#7c8983] max-[600px]:mb-[5px] max-[600px]:text-[0.63rem]">Travelers</span>
                            <span className="flex min-w-0 items-center gap-[9px] text-[#9a7560]">
                                <UsersRound aria-hidden="true" size={18} />
                                <select
                                    className="w-full min-w-0 appearance-none border-0 bg-transparent p-0 text-[0.91rem] text-[#26342e] outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#bd8c58] max-[600px]:text-[0.86rem]"
                                    name="travelers"
                                    defaultValue="2"
                                >
                                    <option value="1">1 traveler</option>
                                    <option value="2">2 travelers</option>
                                    <option value="3">3 travelers</option>
                                    <option value="4">4+ travelers</option>
                                </select>
                            </span>
                        </label>

                        <button
                            className="inline-flex min-h-[58px] items-center justify-center gap-[9px] rounded-[11px] border-0 bg-[#bd8150] px-6 text-[0.92rem] font-semibold text-white transition hover:-translate-y-px hover:bg-[#a86c3d] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#e5b37e] max-[920px]:m-1 max-[920px]:min-h-[52px] max-[600px]:m-0 max-[600px]:mt-[5px] max-[600px]:min-h-[49px]"
                            type="submit"
                        >
                            <Search aria-hidden="true" size={19} />
                            <span>Search</span>
                        </button>
                    </form>

                    <p className="mt-[15px] mb-0 ml-[3px] text-[0.82rem] tracking-[0.015em] text-white/75 max-[600px]:text-[0.72rem]">Thoughtful trips, made for the way you travel.</p>
                </div>

                <a
                    className="absolute bottom-[30px] left-[clamp(24px,6.5vw,104px)] z-10 inline-flex items-center gap-[10px] text-[0.73rem] uppercase tracking-[0.1em] text-white/80 no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f3bd77] max-[600px]:bottom-[23px] max-[600px]:left-[19px] max-[600px]:text-[0.6rem]"
                    href="#discover"
                >
                    <span className="h-[7px] w-[7px] rounded-full bg-[#f3bd77] shadow-[0_0_0_4px_rgba(243,189,119,0.2)]" />
                    Scroll to discover
                </a>
                <span className="absolute right-[clamp(24px,6.5vw,104px)] bottom-[30px] z-10 text-[0.73rem] uppercase tracking-[0.1em] text-white/70 max-[600px]:right-[19px] max-[600px]:bottom-[23px] max-[600px]:text-[0.6rem]">
                    46° 28′ N &nbsp; 9° 50′ E
                </span>
            </section>

            <section className="px-6 py-[92px] text-center max-[600px]:px-[22px] max-[600px]:py-[68px]" id="discover">
                <p className="m-0 flex items-center justify-center gap-3 text-[0.72rem] font-bold tracking-[0.2em] text-[#a86c3d]">A little further from ordinary</p>
                <h2 className="mt-[18px] mb-3 font-serif text-[clamp(2rem,4vw,3.35rem)] font-normal tracking-[-0.04em] text-[#26342e]">Go where you feel most alive.</h2>
                <p className="mx-auto my-0 max-w-[550px] leading-[1.7] text-[#6e7974]">From slow mornings by the water to trails above the clouds, your next story starts somewhere new.</p>
            </section>

            <section className="mx-auto max-w-[1420px] px-[clamp(24px,6vw,86px)] pb-[110px] max-[600px]:px-[18px] max-[600px]:pb-[76px]" aria-labelledby="popular-title">
                <div className="mb-7 flex items-end justify-between gap-6 max-[600px]:mb-[21px] max-[600px]:block">
                    <div>
                        <p className="m-0 flex items-center gap-3 text-[0.72rem] font-bold tracking-[0.2em] text-[#a86c3d]">Loved by travelers</p>
                        <h2 className="mt-3 mb-0 font-serif text-[clamp(2rem,4vw,3rem)] font-normal tracking-[-0.045em] text-[#26342e]" id="popular-title">
                            Most visited destinations
                        </h2>
                    </div>
                    <p className="mb-[5px] mt-0 max-w-[270px] text-[0.92rem] leading-[1.6] text-[#6e7974] max-[600px]:mt-3 max-[600px]:mb-0">A few places worth adding to your list.</p>
                </div>
                <DestinationCard destination={destinations} />
            </section>

            <section className="bg-[#f6f3ed] px-6 py-[76px] text-center max-[600px]:px-[22px] max-[600px]:py-[58px]" aria-labelledby="travel-reset-title">
                <p className="m-0 text-[0.72rem] font-bold tracking-[0.2em] text-[#a86c3d]">
                    MAKE ROOM TO BREATHE
                </p>
                <h2
                    className="mx-auto mt-4 mb-4 max-w-[790px] font-serif text-[clamp(2rem,4vw,3.25rem)] font-normal leading-[1.12] tracking-[-0.04em] text-[#26342e]"
                    id="travel-reset-title"
                >
                    Travel is more than a trip. It’s a little therapy for the soul.
                </h2>
                <p className="mx-auto my-0 max-w-[610px] leading-[1.75] text-[#6e7974]">
                    Slow down, breathe deeply, and find a little calm. Choose your destination and make space for a reset.
                </p>
                <a
                    className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#bd8150] px-6 py-3 text-sm font-semibold text-white no-underline transition-colors hover:bg-[#a86c3d] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a86c3d]"
                    href="#popular-title"
                >
                    Choose your destination
                    <ArrowUpRight aria-hidden="true" size={17} />
                </a>
            </section>

            <Testimonials />
        </main>
    );
}
