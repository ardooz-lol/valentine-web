"use client"
import { useState } from "react"
import MusicPlayer from "../components/MusicPlayer"
import { useRouter } from "next/navigation"

export default function Home() {
  const [playMusic, setPlayMusic] = useState(false)
  const router = useRouter()

  const handleClick = () => {
    setPlayMusic(true)
    setTimeout(() => {
      router.push("/timeline")
    }, 500)
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-pink-200 to-pink-400 text-white text-center p-6">
      
      <MusicPlayer play={playMusic} />

      <h1 className="text-4xl font-bold mb-4">
        alooww MY BINI GUEHHH 💖
      </h1>

      <p className="mb-8 text-lg">
        Aku ada sesuatu yang mau aku tunjukin ke kamu…
      </p>

      <button
        onClick={handleClick}
        className="bg-white text-pink-500 px-6 py-3 rounded-full font-semibold shadow-lg hover:scale-110 transition"
      >
        Kalo udah siap tekan disinii yaawwww cintakuu 💌
      </button>
    </main>
  )
}
