"use client";

import { useEffect } from "react";

const ADSENSE_SRC =
  "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5487855087179282";

export default function AdSenseScript() {
  useEffect(() => {
    if (!document.querySelector(`script[src="${ADSENSE_SRC}"]`)) {
      const script = document.createElement("script");
      script.async = true;
      script.src = ADSENSE_SRC;
      script.crossOrigin = "anonymous";
      document.head.appendChild(script);
    }

    return () => {
      document
        .querySelectorAll(
          "script[src^=\"https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js\"]",
        )
        .forEach((node) => node.remove());
      document
        .querySelectorAll(
          "ins.adsbygoogle, iframe[src*=\"googlesyndication.com\"], iframe[src*=\"doubleclick.net\"]",
        )
        .forEach((node) => node.remove());
    };
  }, []);

  return null;
}
