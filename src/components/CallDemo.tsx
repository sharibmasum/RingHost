"use client";

import { useEffect, useRef, useState } from "react";

const transcript: { speaker: "Diner" | "RingHost AI"; line: string }[] = [
  { speaker: "RingHost AI", line: "Thanks for calling Vietnam Restaurant, how can I help?" },
  { speaker: "Diner", line: "Hi, table for 4, Friday around 7?" },
  { speaker: "RingHost AI", line: "Let me check... I have 7:15 or 7:45 Friday. Which works?" },
  { speaker: "Diner", line: "7:15 is great." },
  { speaker: "RingHost AI", line: "Booked — 4 guests, Friday 7:15pm. Text confirmation on its way." },
];

const typewriterPhrases = [
  "Type your restaurant and your city",
  "Pronto's Pizza, London Ontario",
];

function useTypewriter(phrases: string[], active: boolean) {
  const [text, setText] = useState("");
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!active) {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      setText("");
      return;
    }

    let phraseIndex = 0;
    let charIndex = 0;
    let deleting = false;

    const tick = () => {
      const phrase = phrases[phraseIndex];

      if (!deleting) {
        charIndex += 1;
        setText(phrase.slice(0, charIndex));
        if (charIndex === phrase.length) {
          deleting = true;
          timeoutRef.current = setTimeout(tick, 1400);
        } else {
          timeoutRef.current = setTimeout(tick, 45);
        }
        return;
      }

      charIndex -= 1;
      setText(phrase.slice(0, charIndex));
      if (charIndex === 0) {
        deleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        timeoutRef.current = setTimeout(tick, 400);
      } else {
        timeoutRef.current = setTimeout(tick, 25);
      }
    };

    timeoutRef.current = setTimeout(tick, 45);

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [active, phrases]);

  return text;
}

export default function CallDemo() {
  const [status, setStatus] = useState<"idle" | "calling" | "ended">("idle");
  const [visibleLines, setVisibleLines] = useState(0);
  const [focused, setFocused] = useState(false);
  const [value, setValue] = useState("");
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const animatedText = useTypewriter(
    typewriterPhrases,
    status === "idle" && !focused && value === "",
  );

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const startCall = () => {
    setStatus("calling");
    setVisibleLines(0);
    const reveal = (i: number) => {
      timeoutRef.current = setTimeout(() => {
        setVisibleLines(i + 1);
        if (i + 1 < transcript.length) {
          reveal(i + 1);
        } else {
          timeoutRef.current = setTimeout(() => setStatus("ended"), 900);
        }
      }, 1100);
    };
    reveal(0);
  };

  const endCall = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setStatus("idle");
    setVisibleLines(0);
  };

  return (
    <div className="w-full max-w-xl rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur-sm card-shadow">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <input
            type="text"
            value={value}
            disabled={status !== "idle"}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            onChange={(e) => setValue(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white outline-none disabled:opacity-50"
          />
          {!value && !focused && (
            <div className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-sm text-white/40">
              <span>{animatedText}</span>
              <span className="ml-0.5 inline-block h-4 w-px animate-pulse bg-white/40" />
            </div>
          )}
        </div>

        {status === "idle" || status === "ended" ? (
          <button
            onClick={startCall}
            className="flex items-center justify-center gap-2 rounded-xl bg-mint px-5 py-3 text-sm font-semibold text-[#06070a] transition hover:brightness-95"
          >
            <span className="h-0 w-0 border-y-4 border-l-6 border-y-transparent border-l-[#06070a]" />
            Start call
          </button>
        ) : (
          <button
            onClick={endCall}
            className="rounded-xl border border-red-400/30 bg-red-500/10 px-5 py-3 text-sm font-semibold text-red-300 transition hover:bg-red-500/15"
          >
            End call
          </button>
        )}
      </div>

      <div
        className={`mt-4 rounded-xl border border-white/5 bg-black/30 p-4 ${
          status === "idle" ? "" : "min-h-[168px]"
        }`}
      >
        {status === "idle" && (
          <p className="text-sm text-white/40">
            Type your restaurant and city above, then press start to hear how
            RingHost&apos;s AI host answers a real reservation call — checking
            availability, booking the table, and confirming by text.
          </p>
        )}
        {status !== "idle" && (
          <ul className="flex flex-col gap-2.5">
            {transcript.slice(0, visibleLines).map((line, i) => (
              <li
                key={i}
                className={`flex gap-2 text-sm ${
                  line.speaker === "RingHost AI" ? "text-mint" : "text-white/80"
                }`}
              >
                <span className="shrink-0 font-medium">{line.speaker}:</span>
                <span className={line.speaker === "RingHost AI" ? "text-white/90" : ""}>
                  {line.line}
                </span>
              </li>
            ))}
            {status === "calling" && visibleLines < transcript.length && (
              <li className="flex gap-1 pl-0.5 text-white/30">
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-white/40 [animation-delay:-0.2s]" />
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-white/40" />
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-white/40 [animation-delay:0.2s]" />
              </li>
            )}
          </ul>
        )}
      </div>
    </div>
  );
}
