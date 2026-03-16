import Image from 'next/image';
import CorpinLogo from './CorpinLogo';

export default function ImagePanel() {
  return (
    <div className='relative flex flex-col overflow-hidden bg-gray-900 h-full w-full'>
      <Image
        src='/signup-bg.png'
        alt='Corpin background'
        fill
        className='object-cover opacity-60'
        priority
      />
      {/* Logo — top */}
      <div className='relative z-10 flex justify-center pt-10'>
        <CorpinLogo />
      </div>
      {/* Tagline — bottom */}
      <div className='relative z-10 mt-auto flex flex-col items-center text-center px-[clamp(2rem,5vw,4rem)] pb-[clamp(2rem,5vw,4rem)]'>
        <h2 className='text-fluid-display font-semibold text-white leading-tight mb-4'>
          Vergleichen.
          <br />
          Einordnen. Besser
          <br />
          werden.
        </h2>
        <p className='text-fluid-base font-normal text-muted leading-relaxed max-w-xs'>
          Willkommen bei der Reifegrad-Plattform für Entscheidungsträger,
          basierend auf der grössten KI-Reifegrad-Umfrage der Schweiz.
        </p>
      </div>
    </div>
  );
}
