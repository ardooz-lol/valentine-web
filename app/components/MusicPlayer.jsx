"use client"
import { useEffect, useRef } from "react"

export default function MusicPlayer({ play }) {
  const audioRef = useRef(null)

  useEffect(() => {
    if (play && audioRef.current) {
      audioRef.current.volume = 0.4
      audioRef.current.play().catch(() => {})
    }
  }, [play])

  return (
    <audio ref={audioRef} loop>
      <source src="/music/valentine.mp3" type="audio/mp3" />
    </audio>
  )
}
