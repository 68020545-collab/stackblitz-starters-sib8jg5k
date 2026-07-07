'use client';
import { useSearchParams } from 'next/navigation';

export default function YouTubeTest() {
  const ytid = useSearchParams();
  const yturl = 'https://youtu.be/UpP1m_73LBw?si=MP-blg8n2ZeKUoWa';
  return (
    <main className="min-h-screen p-8">
      <h1 className="text-3xl font-bold mb-6">YouTube Test</h1>

      <div className="max-w-4xl">
        <iframe
          width="560"
          height="315"
          src="https://www.youtube-nocookie.com/embed/jNQXAC9IVRw?si=ABc7qw8rf2zphLSq"
          title="YouTube video player"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        ></iframe>
      </div>
    </main>
  );
}
