"use client"
import { useEffect, useState, useRef } from "react"

export default function Letter() {
  const [hearts, setHearts] = useState([])
  const audioRef = useRef(null)

  useEffect(() => {
    // generate posisi hati setelah client render
    const newHearts = Array.from({ length: 15 }).map(() => ({
      left: Math.random() * 100,
      top: Math.random() * 100,
    }))
    setHearts(newHearts)

    // auto play lagu
    if (audioRef.current) {
      audioRef.current.volume = 0.4
      audioRef.current.play().catch(() => {})
    }
  }, [])

  return (
    <main className="min-h-screen flex items-center justify-center bg-pink-200 text-center p-6 overflow-hidden relative">
      
     {/* hearts background */}
      <div className="absolute inset-0 pointer-events-none">
        {hearts.map((heart, i) => (
          <span
            key={i}
            className="absolute text-pink-400 animate-bounce select-none"
            style={{
              left: heart.left + "%",
              top: heart.top + "%",
              fontSize: "20px",
            }}
          >
            💖
          </span>
        ))}
      </div>

      {/* audio */}
      <audio ref={audioRef} loop>
        <source src="/music/valentine.mp3" type="audio/mp3" />
      </audio>

      {/* letter card */}
      <div className="bg-white p-6 sm:p-8 rounded-2xl shadow max-w-xl w-full relative z-10">
        <h1 className="text-xl sm:text-2xl font-bold text-pink-500 mb-4">
          For my favorite person 🤍
        </h1>

        <p className="text-gray-700 leading-relaxed">

            Happy Valentine’s Day, my love.

            I don’t really know how to start this without sounding cheesy, but then again… you make me cheesy in the best way possible. Since you came into my life, everything feels softer, warmer, and somehow more home. You’re not just someone I love — you’re my safe place, my best friend, my favorite notification, and the reason I smile at my phone like an idiot.
            Thank you for being you.
            For your patience when I’m being annoying.
            For your laugh that instantly fixes my mood.
            For the way you care about the smallest things, including me.
            I love how you exist — the way you talk, the way you think, even the way you get mad (a little scary but still cute). You make my world feel more colorful without even trying.
            If love had a definition, it would probably look like us:
            late night talks, random jokes that only we understand, sending each other reels, and those quiet moments where we don’t have to say anything but still feel everything.
            I might not always be perfect, but one thing I’m sure about is this:
            I choose you. Today, tomorrow, and in every version of my future.
            You’re my favorite chapter that I never want to end.
            Stay with me, okay? Let’s keep growing, keep laughing, and keep being *us*.
            I love you more than words, more than coffee, more than sleep (and you know that’s serious).
            Forever yours.

          <br /><br />
          Happy Valentine sayang 🤍🤍🤍🤍🤍🤍🤍🤍
        </p>

        <p className="mt-6 text-pink-500 font-semibold">
          — the luckiest person to have you, ALWAYSSSS 💌
        </p>
      </div>
    </main>
  )
}
