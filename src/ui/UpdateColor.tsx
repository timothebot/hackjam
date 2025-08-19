"use client";
import { useEffect, useState } from "react";

export default function UpdateColor() {
    const [hue, setHue] = useState(109);
    const [windowSize, setWindowSize] = useState(1000);

    useEffect(() => {
        setWindowSize(window.innerWidth);
        const eventHandler = () => setWindowSize(window.innerWidth);
        window.addEventListener("resize", eventHandler);
        return () => {
            window.removeEventListener("resize", eventHandler);
        };
    }, []);

    useEffect(() => {
        document.body.style = "--hj-hue: " + hue + ";";
        if (windowSize < 765) {
            setHue(109);
            return;
        }
        const timeout = setTimeout(() => {
            if (hue >= 360) {
                setHue(0);
            } else {
                setHue(hue + 1);
            }
        }, 40);
        return () => {
            clearTimeout(timeout);
        }
    }, [hue, windowSize]);

    return <></>;
}