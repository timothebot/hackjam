import Image from "next/image";

export default function Join() {
    return (
        <div className="mx-auto max-w-xl mt-16 relative grid place-content-center">
            <a
                href="https://discord.gg/HagUHAs9gG"
                className="absolute top-1/2 left-1/2 rounded-xl not-md:min-w-56 px-3 py-4 border-4 cursor-pointer font-bold -translate-1/2 text-xl md:text-2xl hover:bg-[var(--hj-hsl)] dark:hover:text-shadow-stone-950 dark:text-white"
            >
                Join Discord Server
            </a>
            <Image
                src={"/join.gif"}
                height={100}
                width={200}
                alt="idea"
                className="pixelated w-96 pointer-events-none"
            />
        </div>
    );
}
