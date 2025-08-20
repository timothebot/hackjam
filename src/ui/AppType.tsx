"use client";
import Image from "next/image";
import { useEffect, useState } from "react";

const appTypes: string[] = [
    "fitness logger",
    "daily affirmation pusher",
    "ADHD-friendly calendar",
    "voice memo vault",
    "simple gratitude journal",
    "offline website clipper",
    "spaced repetition flashcards",
    "image-to-text OCR tool",
    "text-to-speech reader",
    "focus playlist generator",
    "command-line cheat sheet",
    "shortcut launcher",
    "custom dice roller",
    "dream journal tracker",
    "shopping list creator",
    "resume builder",
    "plant watering tracker",
    "low-energy weather app",
    "study session timer",
    "life goals tracker",
    "inspirational quote rotator",
    "quick drawing canvas",
    "random activity suggester",
    "email sanity filter",
    "self-destructing notes",
    "breathing exercise coach",
    "friend birthday tracker",
    "shared task board",
    "app usage limiter",
    "location-based reminders",
    "pre-sleep brain dump",
    "private thought journal",
    "packing list creator",
    "motivational widget",
    "custom QR code generator",
    "visual habit tracker",
    "emotion-color tool",
    "pre-meeting checklist",
    "tiny CRM for friends",
    "distraction logging tool",
    "expense splitting tracker",
    "anti-doomscrolling blocker",
    "solo boardgame timer",
    "idle time usage logger",
    "time zone cheat sheet",
];

type Ideas = {
    first: string;
    second: string;
};

function getRandomIndex() {
    return Math.floor(Math.random() * appTypes.length)
}

function getRandomIdeas(): Ideas {
    const ideaOne = appTypes[getRandomIndex()];
    const ideaTwo = appTypes[getRandomIndex()];
    return {
        first: ideaOne,
        second: ideaTwo
    }
}

export default function AppType() {
    const [ideas, setIdeas] = useState<Ideas>();

    useEffect(() => {
        setIdeas(getRandomIdeas());
    }, []);

    return (
        <div
            onClick={() => setIdeas(getRandomIdeas())}
            className="bg-stone-200 w-full md:w-64 relative rounded-xl px-3 pt-6 text-center mt-16 cursor-pointer hover:bg-stone-300 dark:bg-stone-900 dark:hover:bg-stone-800">
            <Image
                src={"/idea.gif"}
                height={100}
                width={80}
                alt="idea"
                className="pixelated w-8 md:w-12 absolute bottom-[calc(100%_-_10px)] md:bottom-[calc(100%_-_15px)] left-5 md:right-8/12"
            />
            <span className="not-md:text-lg font-semibold opacity-90">
                {ideas?.first}
            </span>
            <span className="opacity-50 block select-none">
            x
            </span>
            <span className="not-md:text-lg font-semibold opacity-90">
                {ideas?.second}
            </span>
            <span className="block pb-4 pt-2 opacity-40 italic text-xs select-none">click to refresh examples</span>
        </div>
    );
}
