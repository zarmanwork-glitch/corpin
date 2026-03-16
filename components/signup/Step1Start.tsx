import ImagePanel from './ImagePanel';

interface Props {
  onNext: (email: string) => void;
}

export default function Step1Start({ onNext }: Props) {
  return (
    <div className='min-h-screen lg:h-screen grid grid-cols-1 lg:grid-cols-[40%_60%]'>
      {/* Left: Form */}
      <div className='flex items-center justify-center bg-[#f7f7f8] px-[clamp(1.5rem,6vw,4rem)] py-[clamp(3rem,8vh,5rem)]'>
        <div className='w-full max-w-sm'>
          <h1 className='text-fluid-2xl font-semibold text-heading leading-snug mb-3'>
            Sign up for your AI
            <br />
            maturity platform
          </h1>
          <p className='text-fluid-base text-subheading mb-8 leading-relaxed'>
            Create your account to measure and benchmark your
            organization&apos;s AI readiness.
          </p>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              const fd = new FormData(e.currentTarget);
              onNext(fd.get('email') as string);
            }}
          >
            <div className='mb-4'>
              <label className='block text-fluid-sm font-medium text-gray-700 mb-1.5'>
                Work email
              </label>
              <input
                type='email'
                name='email'
                required
                className='w-full border border-gray-300 rounded-sm px-3 py-2 text-fluid-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent'
              />
            </div>
            <button
              type='submit'
              className='w-full py-2.5 px-4 rounded-sm text-fluid-sm font-medium text-white bg-primary transition-opacity hover:opacity-90'
            >
              Sign up
            </button>
          </form>
        </div>
      </div>

      {/* Right: Image */}
      <div className='hidden lg:flex h-full'>
        <ImagePanel />
      </div>
    </div>
  );
}
