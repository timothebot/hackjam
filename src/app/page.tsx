import About from "@/ui/About";
import Hero from "@/ui/Hero";
import Join from "@/ui/Join";
import UpdateColor from "@/ui/UpdateColor";

export default function Home() {
    return (
        <>
            <div className="m-8">
                <Hero />
                <About />
                <Join />
                <UpdateColor />
            </div>
            <footer className="w-full text-center p-6 mt-32 opacity-70">
                made with &lt;3 by{" "}
                <a
                    target={"_blank"}
                    className="underline"
                    href="https://github.com/timothebot"
                    title="timothebot GitHub profile"
                >
                    timothebot
                </a>{" "}
                and{" "}
                <a
                    className="underline"
                    target={"_blank"}
                    href="https://www.jamegam.com/"
                    title="JameGam GameJam site"
                >
                    JameGam
                </a>

                <span className="mx-4">
                    {"//"}
                </span>
                <a
                    className="underline"
                    target={"_blank"}
                    href="https://github.com/timothebot/hackjam"
                    title="HackJam.dev repository"
                >
                    HackJam.dev repo
                </a>
            </footer>
        </>
    );
}
