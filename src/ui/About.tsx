import AppType from "@/ui/AppType";
import Image from "next/image";

export default function About() {
    return (
        <div className="mx-auto max-w-xl">
            <div className="sm:flex gap-4 my-16 items-center">
                <div className="not-sm:float-left sm:w-96 md:w-54 grid place-content-center">
                    <Image
                        src={"/question.png"}
                        height={100}
                        width={80}
                        alt="idea"
                        className="pixelated max-w-10/12"
                    />
                </div>
                <p className="text-xl">
                    HackJam.dev is a <u>weekend long</u> competition that happens once
                    a month. During the competition, everyone has to create an
                    app (or a prototype) that combines two app types.
                </p>
            </div>
            <div className="sm:flex gap-2 sm:gap-1 my-16 items-center">
                <div className="not-sm:float-right sm:order-1 sm:w-64 grid place-content-center">
                    <Image
                        src={"/winner.png"}
                        height={100}
                        width={80}
                        alt="idea"
                        className="pixelated max-w-10/12"
                    />
                </div>
                <p className="text-xl">
                    Don&#39;t worry if your result is not perfect! The goal is to&nbsp;
                    <u>boost your skills</u> and have a <u>fun time</u>!
                </p>
            </div>
            <div className="flex not-md:flex-wrap gap-6 my-16 items-center">
                <p className="text-xl md:mt-16">
                    Your creation should <u>uniquely combine two different app types</u>. Maybe they match, maybe they require a creative solution.
                </p>
                <div className="h-full not-md:mt-12 not-md:w-full">
                    <AppType />
                </div>
            </div>
        </div>
    );
}
