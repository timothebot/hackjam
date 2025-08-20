export default function Hero() {
    return (
        <div className="mx-auto max-w-3xl grid  gap-x-16 relative place-content-center h-[270px]">
            <div className="z-10">
                <h1 className="font-semibold text-6xl text-wrap md:text-9xl font-mono">
                    hackJam
                    <span className="not-sm:block not-md:opacity-60 text-3xl">.dev</span>
                </h1>
            </div>
            <div className="text-xl md:text-3xl/relaxed mt-4 z-10 flex items-center  not-md:font-semibold">
                <div>
                    <p>
                        Monthly mini-hackatons to challenge your problem solving
                        and coding skills! Great for all skill levels!
                    </p>
                </div>
            </div>
        </div>
    );
}
