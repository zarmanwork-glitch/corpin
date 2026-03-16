import ImagePanel from './ImagePanel';

interface Props {
  email: string;
  onNext: () => void;
  onBack: () => void;
}

export default function Step2Account({ email, onNext, onBack }: Props) {
  return (
    <div className='min-h-screen lg:h-screen grid grid-cols-1 lg:grid-cols-[40%_60%]'>
      {/* Left: Form */}
      <div className='flex items-center justify-center bg-white px-[clamp(1.5rem,6vw,4rem)] py-[clamp(3rem,8vh,5rem)]'>
        <div className='w-full max-w-sm'>
          <p className='text-fluid-xs font-semibold tracking-widest text-gray-400 uppercase mb-2'>
            Step 1/3
          </p>
          <h1 className='text-fluid-2xl font-semibold text-heading leading-snug mb-2'>
            Create your account
          </h1>
          <p className='text-fluid-base text-subheading mb-7 leading-relaxed'>
            Set up your account to start analyzing and tracking
            organization&apos;s AI maturity.
          </p>

          <div className='mb-4'>
            <label className='block text-fluid-sm font-medium text-gray-700 mb-1.5'>
              Work email
            </label>
            <input
              type='email'
              defaultValue={email}
              className='w-full border border-gray-300 rounded-sm px-3 py-2 text-fluid-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent'
            />
          </div>

          <div className='grid grid-cols-2 gap-3 mb-4'>
            <div>
              <label className='block text-fluid-sm font-medium text-gray-700 mb-1.5'>
                First name
              </label>
              <input
                type='text'
                className='w-full border border-gray-300 rounded-sm px-3 py-2 text-fluid-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent'
              />
            </div>
            <div>
              <label className='block text-fluid-sm font-medium text-gray-700 mb-1.5'>
                Last name
              </label>
              <input
                type='text'
                className='w-full border border-gray-300 rounded-sm px-3 py-2 text-fluid-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent'
              />
            </div>
          </div>

          <div className='mb-7'>
            <label className='block text-fluid-sm font-medium text-gray-700 mb-1.5'>
              Password
            </label>
            <input
              type='password'
              className='w-full border border-gray-300 rounded-sm px-3 py-2 text-fluid-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent'
            />
          </div>

          <div className='flex gap-3'>
            <button
              onClick={onBack}
              className='flex-1 border border-gray-300 text-gray-700 font-medium py-2.5 px-4 rounded-sm text-fluid-sm bg-white hover:bg-gray-50 transition-colors'
            >
              Back
            </button>
            <button
              onClick={onNext}
              className='flex-1 py-2.5 px-4 rounded-sm text-fluid-sm font-medium text-white bg-primary transition-opacity hover:opacity-90'
            >
              Continue
            </button>
          </div>
        </div>
      </div>

      {/* Right: Image */}
      <div className='hidden lg:flex h-full'>
        <ImagePanel />
      </div>
    </div>
  );
}
