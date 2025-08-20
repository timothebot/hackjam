"use client";
import { useEffect, useState } from "react";

export default function UpdateColor() {
    const [hue, setHue] = useState(109);

    useEffect(() => {
        document.body.style = "--hj-hue: " + hue + ";";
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
    }, [hue]);

    return <></>;
}