import { Compass } from "lucide-react";
import { Link } from "@tanstack/react-router";

const socialLinks = [
    { name: "Instagram", href: "https://www.instagram.com/" },
    { name: "Facebook", href: "https://www.facebook.com/" },
    { name: "YouTube", href: "https://www.youtube.com/" },
];

function SocialIcon({ name }) {
    if (name === "Instagram") {
        return (
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-[18px] w-[18px]">
                <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.8" />
                <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
            </svg>
        );
    }

    if (name === "Facebook") {
        return (
            <svg viewBox="0 0 24 24" aria-hidden="true" className="h-[18px] w-[18px]">
                <path
                    fill="currentColor"
                    d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.6V3.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V10H7.2v3h2.8v8h3.5Z"
                />
            </svg>
        );
    }

    return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className="h-[18px] w-[18px]">
            <rect x="2" y="5" width="20" height="14" rx="4" fill="currentColor" />
            <path d="m10 9 5 3-5 3V9Z" fill="#17211e" />
        </svg>
    );
}

export default function Footer() {
    return (
        <footer className="bg-[#17211e] text-white">
            <div className="mx-auto flex max-w-[1420px] flex-wrap items-center justify-between gap-8 px-[clamp(24px,6vw,86px)] py-10 max-[600px]:px-[18px]">
                <div>
                    <Link
                        className="inline-flex items-center gap-2 text-[1.4rem] font-bold tracking-[-0.05em] text-white no-underline"
                        to="/"
                        aria-label="Holiday home"
                    >
                        <Compass className="text-[#f3bd77]" aria-hidden="true" size={24} />
                        <span>Holiday</span>
                    </Link>
                    <p className="mb-0 mt-2 text-sm text-white/65">Find your own way.</p>
                </div>

                <div>
                    <p className="mb-3 mt-0 text-[0.72rem] font-bold uppercase tracking-[0.16em] text-white/70">
                        Follow us
                    </p>
                    <div className="flex items-center gap-4">
                        {socialLinks.map(({ name, href }) => (
                            <a
                                className="inline-flex items-center gap-2 text-sm text-white/85 no-underline transition-colors hover:text-[#f3bd77] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f3bd77]"
                                href={href}
                                key={name}
                                target="_blank"
                                rel="noreferrer"
                                aria-label={name}
                            >
                                <SocialIcon name={name} />
                                <span className="sr-only">{name}</span>
                            </a>
                        ))}
                    </div>
                </div>
            </div>
            <div className="border-t border-white/15">
                <p className="mx-auto my-0 max-w-[1420px] px-[clamp(24px,6vw,86px)] py-4 text-xs text-white/60 max-[600px]:px-[18px]">
                    © {new Date().getFullYear()} Holiday. All rights reserved.
                </p>
            </div>
        </footer>
    );
}
