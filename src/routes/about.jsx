import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/about")({
    component: About,
});

function About() {
    return (
        <main className="min-h-screen px-6 pt-36 text-center">
            <h1 className="m-0 font-serif text-5xl font-normal text-[#26342e]">
                About Page
            </h1>
        </main>
    );
}

