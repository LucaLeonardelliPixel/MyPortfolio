"use client";
import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";

export default function EmptyState() {
  const containerRef = useRef(null);
  const dotRef = useRef<Array<HTMLSpanElement | null>>([]);

  const text = "WoRk iN PRoGReSs";
  
  // Dividiamo la frase in parole
  const words = text.split(" ");

  const renderWord = (word: string, wordIndex: number) => {
    return (
      // "whitespace-nowrap" impedisce alla parola di rompersi a metà
      <span key={wordIndex} className="whitespace-nowrap inline-block">
        {word.split("").map((char, charIndex) => {
          const colorClass = Math.random() > 0.5 ? "text-slate-500" : "text-slate-300";
          return (
            <span key={charIndex} className={`inline-block ${colorClass}`}>
              {char}
            </span>
          );
        })}
        {/* Aggiungiamo uno spazio dopo ogni parola tranne l'ultima */}
        {wordIndex < words.length - 1 && <span>&nbsp;</span>}
      </span>
    );
  };

  useEffect(() => {
    let ctx = gsap.context(() => {
      const tl = gsap.timeline({
        repeat: -1,
        repeatDelay: 2,
      });

      tl.to(dotRef.current, {
        y: -25,
        color: "#fde047", // yellow-300
        duration: 0.4,
        stagger: {
          each: 0.15,
          yoyo: true,
          repeat: 1,
        },
        ease: "power2.out",
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div 
      ref={containerRef} 
      className="flex flex-col items-center justify-center py-32 border-t border-t-slate-100 w-full overflow-hidden"
    >
      <div className="flex flex-col items-center w-full px-4">
        <h2 className="text-5xl md:text-8xl lg:text-9xl font-black tracking-tighter flex flex-wrap justify-center text-center leading-tight">
          {/* Mappiamo le parole invece delle singole lettere direttamente */}
          {words.map((word, i) => renderWord(word, i))}
          
          <div className="flex ml-2 md:ml-4">
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                ref={(el) => { dotRef.current[i] = el; }}
                className="text-slate-600 inline-block"
              >
                .
              </span>
            ))}
          </div>
        </h2>
        
        <p className="mt-8 text-slate-400 text-lg md:text-2xl font-light uppercase tracking-[0.3em] opacity-70 text-center">
          The educational blog is coming soon
        </p>
      </div>
    </div>
  );
}