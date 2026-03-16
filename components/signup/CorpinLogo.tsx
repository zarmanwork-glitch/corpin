import Image from 'next/image';

export default function CorpinLogo() {
  return (
    <div className='flex items-center gap-2'>
      <Image
        src='/corpin-logo.svg'
        alt='Corpin icon'
        width={28}
        height={28}
        priority
      />
      <span className='text-white text-lg font-semibold tracking-wide'>
        corp<span className='text-primary'>·</span>in
      </span>
    </div>
  );
}
