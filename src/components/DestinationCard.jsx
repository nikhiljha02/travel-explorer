import { ArrowUpRight, Star, UsersRound } from "lucide-react";

function DestinationCard({ destination }) {
    return (
        <div className="grid grid-cols-4 gap-[18px] max-[920px]:grid-cols-2 max-[600px]:gap-3 max-[360px]:grid-cols-1">
            {destination.map((des) => (
                <article className="group relative isolate min-h-[365px] overflow-hidden rounded-2xl bg-[#41564a] text-white shadow-[0_10px_28px_rgba(28,42,35,0.1)] max-[920px]:min-h-[340px]" key={des.name}>
                    <img className="absolute inset-0 -z-10 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" src={des.image} alt={des.imageAlt} loading="lazy" />
                    <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#0e1b17]/80 via-transparent to-[#0e1b17]/35" aria-hidden="true" />

                    <div className="flex items-center justify-between gap-2 p-[15px] max-[600px]:items-start max-[600px]:p-[10px]">
                        <span className="inline-flex min-h-[31px] items-center gap-[6px] whitespace-nowrap rounded-full border border-white/35 bg-[#18231e]/40 px-[10px] text-[0.7rem] font-semibold text-white backdrop-blur-sm max-[600px]:min-h-[27px] max-[600px]:gap-1 max-[600px]:px-[7px] max-[600px]:text-[0.61rem]">
                            <UsersRound aria-hidden="true" size={14} />
                            {des.visitors} visited
                        </span>
                        <span className="inline-flex min-h-[31px] items-center gap-1 whitespace-nowrap rounded-full border border-white/35 bg-[#18231e]/40 px-[10px] text-[0.7rem] font-semibold text-[#ffdc9e] backdrop-blur-sm max-[600px]:min-h-[27px] max-[600px]:gap-1 max-[600px]:px-[7px] max-[600px]:text-[0.61rem]">
                            <Star aria-hidden="true" size={14} fill="currentColor" />
                            {des.rating}
                        </span>
                    </div>

                    <div className="absolute right-[55px] bottom-[21px] left-[19px] max-[600px]:right-[42px] max-[600px]:bottom-4 max-[600px]:left-3">
                        <p className="mb-[5px] mt-0 flex items-center gap-[7px] text-[0.77rem] font-medium text-white/85 max-[600px]:text-[0.68rem]">
                            <span className="text-base leading-none" aria-hidden="true">
                                {des.flag}
                            </span>
                            {des.country}
                        </p>
                        <h3 className="m-0 text-[clamp(1.2rem,1.7vw,1.65rem)] font-semibold leading-[1.15] tracking-[-0.03em] text-white max-[600px]:text-[clamp(1rem,4.6vw,1.35rem)]">{des.name}</h3>
                    </div>

                    <span className="absolute right-4 bottom-5 grid h-[35px] w-[35px] place-items-center rounded-full border border-white/55 bg-[#18231e]/25 text-white backdrop-blur-sm max-[600px]:right-[9px] max-[600px]:bottom-[14px] max-[600px]:h-[29px] max-[600px]:w-[29px]">
                        <ArrowUpRight size={19} />
                    </span>
                </article>
            ))}
        </div>
    );
}

export default DestinationCard;
