import { Quote, Star } from "lucide-react";

// Sample copy for the layout. Replace these entries with traveler responses when available.
const testimonials = [
    {
        name: "Maya Chen",
        destination: "Kyoto, Japan",
        review: "The quiet mornings and thoughtful little moments made this feel like a real reset.",
    },
    {
        name: "Arjun Mehta",
        destination: "Bali, Indonesia",
        review: "A week away helped me slow down, explore, and come home with a clearer head.",
    },
    {
        name: "Sofia Rossi",
        destination: "Amalfi Coast, Italy",
        review: "Every day felt unhurried: beautiful views, good food, and plenty of room to breathe.",
    },
    {
        name: "Theo Martin",
        destination: "Santorini, Greece",
        review: "We found the perfect balance between exploring somewhere new and doing absolutely nothing.",
    },
    {
        name: "Leah Kim",
        destination: "Kyoto, Japan",
        review: "I came back with lovely memories and the calm feeling I had been hoping to find.",
    },
    {
        name: "Daniel Okafor",
        destination: "Bali, Indonesia",
        review: "It was the first trip in a long time where I could truly switch off and enjoy the moment.",
    },
];

export default function Testimonials() {
    return (
        <section
            className="mx-auto max-w-[1240px] px-[clamp(24px,6vw,86px)] py-[88px] max-[600px]:px-[18px] max-[600px]:py-[66px]"
            aria-labelledby="testimonials-title"
        >
            <div className="mx-auto mb-12 max-w-[650px] text-center max-[600px]:mb-9">
                <p className="m-0 text-[0.72rem] font-bold tracking-[0.2em] text-[#a86c3d]">
                    NOTES FROM THE ROAD
                </p>
                <h2
                    className="mt-3 mb-3 font-serif text-[clamp(2rem,4vw,3rem)] font-normal tracking-[-0.045em] text-[#26342e]"
                    id="testimonials-title"
                >
                    A little love from our travelers
                </h2>
                <p className="m-0 leading-[1.7] text-[#6e7974]">
                    Small moments, new places, and stories worth bringing home.
                </p>
            </div>

            <div className="grid grid-cols-1 items-start gap-4 sm:grid-cols-2 lg:grid-cols-6 lg:gap-x-5 lg:gap-y-5">
                {testimonials.map((testimonial, index) => {
                    const pyramidPosition = [
                        "lg:col-start-3 lg:row-start-1 lg:-rotate-1 lg:translate-y-2",
                        "lg:col-start-1 lg:row-start-2 lg:rotate-1",
                        "lg:col-start-5 lg:row-start-2 lg:-rotate-1 lg:translate-y-4",
                        "lg:col-start-1 lg:row-start-3 lg:-rotate-1 lg:translate-y-2",
                        "lg:col-start-3 lg:row-start-3 lg:rotate-1",
                        "lg:col-start-5 lg:row-start-3 lg:-rotate-1 lg:translate-y-3",
                    ][index];

                    return (
                        <article
                            className={`rounded-[18px] border border-[#e8e4dc] bg-[#fffdf9] p-5 shadow-[0_12px_32px_rgba(38,52,46,0.07)] transition-transform duration-300 hover:-translate-y-1 sm:p-6 lg:col-span-2 ${pyramidPosition}`}
                            key={testimonial.name}
                        >
                            <div className="mb-4 flex items-center justify-between">
                                <Quote className="text-[#bd8150]" aria-hidden="true" size={23} />
                                <div className="flex gap-1 text-[#bd8150]" role="img" aria-label="5 out of 5 stars">
                                    {Array.from({ length: 5 }, (_, starIndex) => (
                                        <Star
                                            key={starIndex}
                                            aria-hidden="true"
                                            size={14}
                                            fill="currentColor"
                                        />
                                    ))}
                                </div>
                            </div>
                            <blockquote className="m-0 text-[0.98rem] leading-[1.7] text-[#46534c]">
                                “{testimonial.review}”
                            </blockquote>
                            <div className="mt-5 border-t border-[#ece8e1] pt-4">
                                <p className="m-0 font-semibold text-[#26342e]">{testimonial.name}</p>
                                <p className="mb-0 mt-1 text-[0.83rem] text-[#7c8983]">
                                    Traveled to {testimonial.destination}
                                </p>
                            </div>
                        </article>
                    );
                })}
            </div>
        </section>
    );
}
