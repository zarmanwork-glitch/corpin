'use client';

import { useState } from 'react';
import Image from 'next/image';

function CorpinLogo() {
  return (
    <div className='flex items-center gap-2'>
      <svg
        width='28'
        height='28'
        viewBox='0 0 28 28'
        fill='none'
        xmlns='http://www.w3.org/2000/svg'
      >
        <path
          d='M14 2L24.39 7.75V19.25L14 25L3.61 19.25V7.75L14 2Z'
          stroke='var(--primary)'
          strokeWidth='2'
          fill='none'
        />
        <path
          d='M17 10.5C16.2 9.57 15.17 9 14 9C11.79 9 10 11.24 10 14C10 16.76 11.79 19 14 19C15.17 19 16.2 18.43 17 17.5'
          stroke='var(--primary)'
          strokeWidth='2'
          strokeLinecap='round'
        />
      </svg>
      <span className='text-white text-lg font-semibold tracking-wide'>
        corp<span className='text-primary'>·</span>in
      </span>
    </div>
  );
}

function ImagePanel() {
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

export default function SignUpPage() {
  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5>(1);
  const [email, setEmail] = useState('');
  const [assessmentType, setAssessmentType] = useState<'self' | 'voice'>(
    'voice',
  );

  if (step === 5) {
    return (
      <div className='min-h-screen lg:h-screen grid grid-cols-1 lg:grid-cols-[40%_60%]'>
        {/* Left: Form */}
        <div className='flex items-center justify-center bg-white px-[clamp(1.5rem,6vw,4rem)] py-[clamp(3rem,8vh,5rem)]'>
          <div className='w-full max-w-sm'>
            <h1 className='text-fluid-2xl font-semibold text-heading leading-snug mb-3'>
              How do you want to run
              <br />
              your maturity assessment?
            </h1>
            <p className='text-fluid-base text-subheading mb-8 leading-relaxed'>
              You&apos;re all set. As a final step, choose how you want to
              complete the assessment. This takes about 8–10 minutes.
            </p>

            {/* Self Assessment option */}
            <button
              onClick={() => setAssessmentType('self')}
              className={`w-full text-left flex items-start gap-4 p-4 rounded-sm border mb-3 transition-colors ${
                assessmentType === 'self'
                  ? 'border-primary bg-blue-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className='mt-0.5 w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center shrink-0'>
                <svg
                  width='20'
                  height='20'
                  viewBox='0 0 24 24'
                  fill='none'
                  xmlns='http://www.w3.org/2000/svg'
                >
                  <path
                    d='M9 12h6M9 16h6M9 8h6M5 4h14a1 1 0 011 1v14a1 1 0 01-1 1H5a1 1 0 01-1-1V5a1 1 0 011-1z'
                    stroke='#3b82f6'
                    strokeWidth='1.5'
                    strokeLinecap='round'
                  />
                </svg>
              </div>
              <div>
                <p className='text-fluid-sm font-semibold text-heading mb-0.5'>
                  Self Assessment
                </p>
                <p className='text-fluid-xs text-subheading leading-relaxed'>
                  Complete the assessment yourself through a structured
                  questionnaire.
                </p>
              </div>
            </button>

            {/* Voice Assessment option */}
            <button
              onClick={() => setAssessmentType('voice')}
              className={`w-full text-left flex items-start gap-4 p-4 rounded-sm border mb-6 transition-colors ${
                assessmentType === 'voice'
                  ? 'border-primary bg-blue-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className='mt-0.5 w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center shrink-0'>
                <svg
                  width='20'
                  height='20'
                  viewBox='0 0 24 24'
                  fill='none'
                  xmlns='http://www.w3.org/2000/svg'
                >
                  <path
                    d='M12 2a3 3 0 00-3 3v7a3 3 0 006 0V5a3 3 0 00-3-3z'
                    stroke='#3b82f6'
                    strokeWidth='1.5'
                    strokeLinecap='round'
                  />
                  <path
                    d='M19 10v2a7 7 0 01-14 0v-2M12 19v3M8 22h8'
                    stroke='#3b82f6'
                    strokeWidth='1.5'
                    strokeLinecap='round'
                  />
                </svg>
              </div>
              <div className='flex-1'>
                <div className='flex items-center gap-2 mb-0.5'>
                  <p className='text-fluid-sm font-semibold text-heading'>
                    Voice Assessment
                  </p>
                  <span className='text-[10px] font-semibold bg-gray-900 text-white px-2 py-0.5 rounded-full tracking-wide uppercase'>
                    New
                  </span>
                </div>
                <p className='text-fluid-xs text-subheading leading-relaxed'>
                  Let the Corpin AI agent guide you through the assessment in an
                  interactive voice conversation.
                </p>
              </div>
            </button>

            <p className='text-fluid-xs text-subheading mb-8'>
              The assessment evaluates your organization across 6 AI maturity
              dimensions.
            </p>

            <div className='flex gap-3'>
              <button
                onClick={() => setStep(4)}
                className='flex-1 border border-gray-300 text-gray-700 font-medium py-2.5 px-4 rounded-sm text-fluid-sm bg-white hover:bg-gray-50 transition-colors'
              >
                Back
              </button>
              <button className='flex-1 py-2.5 px-4 rounded-sm text-fluid-sm font-medium text-white bg-primary transition-opacity hover:opacity-90'>
                Start Assessment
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

  if (step === 4) {
    return (
      <div className='min-h-screen bg-white px-[clamp(1.5rem,6vw,4rem)] py-[clamp(2rem,6vh,4rem)]'>
        <div className='max-w-5xl mx-auto'>
          <p className='text-fluid-xs font-semibold tracking-widest text-gray-400 uppercase mb-2'>
            Step 3/3
          </p>
          <h1 className='text-fluid-2xl font-semibold text-heading leading-snug mb-2'>
            Choose your plan
          </h1>
          <p className='text-fluid-base text-subheading mb-8 leading-relaxed max-w-sm'>
            Define how you want to use CorpIn. You can upgrade anytime as your
            AI maturity journey evolves.
          </p>

          <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
            {/* Free */}
            <div className='border border-gray-200 rounded-sm p-6 flex flex-col'>
              <p className='text-fluid-xl font-semibold text-primary mb-1'>
                Free
              </p>
              <p className='text-fluid-2xl font-semibold text-heading mb-0 leading-none'>
                0{' '}
                <span className='text-fluid-sm font-normal text-subheading'>
                  CHF
                </span>
              </p>
              <hr className='my-4 border-gray-200' />
              <p className='text-fluid-sm text-subheading mb-6 leading-relaxed'>
                For curious leaders who want to get a first snapshot of their
                organization&apos;s AI readiness.
              </p>
              <button
                onClick={() => setStep(3)}
                className='w-full py-2.5 px-4 rounded-sm text-fluid-sm font-medium text-heading bg-gray-100 hover:bg-gray-200 transition-colors mb-6'
              >
                Continue for free
              </button>
              <p className='text-fluid-xs text-subheading mb-3'>
                This includes:
              </p>
              <ul className='space-y-2'>
                {[
                  '1 AI maturity assessment',
                  'Overall AI maturity score',
                  'Scores across 6 maturity dimensions',
                ].map((f) => (
                  <li
                    key={f}
                    className='flex items-start gap-2 text-fluid-sm text-heading'
                  >
                    <span className='text-primary mt-0.5'>✓</span> {f}
                  </li>
                ))}
              </ul>
            </div>

            {/* Premium */}
            <div className='relative border-2 border-primary rounded-sm p-6 flex flex-col'>
              <div className='absolute -top-px left-0 right-0 bg-primary text-white text-center py-1 rounded-t-sm'>
                <span className='text-fluid-xs font-semibold tracking-widest uppercase'>
                  Popular
                </span>
              </div>
              <div className='mt-4'>
                <p className='text-fluid-xl font-semibold text-primary mb-1'>
                  Premium
                </p>
                <p className='text-fluid-2xl font-semibold text-heading mb-0 leading-none'>
                  299{' '}
                  <span className='text-fluid-sm font-normal text-subheading'>
                    CHF / month
                  </span>
                </p>
                <hr className='my-4 border-gray-200' />
                <p className='text-fluid-sm text-subheading mb-6 leading-relaxed'>
                  For organizations that want deeper insights, benchmarking and
                  continuous improvement for their AI maturity.
                </p>
                <button
                  className='w-full py-2.5 px-4 rounded-sm text-fluid-sm font-medium text-white bg-primary hover:opacity-90 transition-opacity mb-6'
                  onClick={() => setStep(5)}
                >
                  Get Premium Plan
                </button>
                <p className='text-fluid-xs text-subheading mb-3'>
                  Everything in Free, plus:
                </p>
                <ul className='space-y-2'>
                  {[
                    'Multiple AI maturity assessments',
                    'Benchmarking against peers',
                    'Detailed dimension insights',
                    'Automated external AI monitoring',
                    'Tailored strategic recommendations',
                    'Board-ready report export',
                  ].map((f) => (
                    <li
                      key={f}
                      className='flex items-start gap-2 text-fluid-sm text-heading'
                    >
                      <span className='text-primary mt-0.5'>✓</span> {f}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Scale */}
            <div className='border border-gray-200 rounded-sm p-6 flex flex-col'>
              <p className='text-fluid-xl font-semibold text-primary mb-1'>
                Scale
              </p>
              <p className='text-fluid-2xl font-semibold text-heading mb-0 leading-none'>
                599{' '}
                <span className='text-fluid-sm font-normal text-subheading'>
                  CHF / month
                </span>
              </p>
              <hr className='my-4 border-gray-200' />
              <p className='text-fluid-sm text-subheading mb-6 leading-relaxed'>
                For enterprise teams that want to operationalize AI maturity
                intelligence across systems and workflows.
              </p>
              <button className='w-full py-2.5 px-4 rounded-sm text-fluid-sm font-medium text-heading bg-gray-100 hover:bg-gray-200 transition-colors mb-6'>
                Get Scale Plan
              </button>
              <p className='text-fluid-xs text-subheading mb-3'>
                Everything in Premium, plus:
              </p>
              <ul className='space-y-2'>
                {[
                  'API access',
                  'System integrations (ERP, CRM, etc.)',
                  'Skills tracking & AI training',
                  'AI initiative management',
                ].map((f) => (
                  <li
                    key={f}
                    className='flex items-start gap-2 text-fluid-sm text-heading'
                  >
                    <span className='text-primary mt-0.5'>✓</span> {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className='min-h-screen lg:h-screen grid grid-cols-1 lg:grid-cols-[40%_60%]'>
      {step === 1 ? (
        <>
          {/* Step 1 — Left: Form */}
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

              <div className='mb-4'>
                <label className='block text-fluid-sm font-medium text-gray-700 mb-1.5'>
                  Work email
                </label>
                <input
                  type='email'
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className='w-full border border-gray-300 rounded-sm px-3 py-2 text-fluid-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent'
                />
              </div>

              <button
                onClick={() => setStep(2)}
                className='w-full py-2.5 px-4 rounded-sm text-fluid-sm font-medium text-white bg-primary transition-opacity hover:opacity-90'
              >
                Sign up
              </button>
            </div>
          </div>

          {/* Step 1 — Right: Image */}
          <div className='hidden lg:flex h-full'>
            <ImagePanel />
          </div>
        </>
      ) : step === 2 ? (
        <>
          {/* Step 2 — Left: Form */}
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
                  onClick={() => setStep(1)}
                  className='flex-1 border border-gray-300 text-gray-700 font-medium py-2.5 px-4 rounded-sm text-fluid-sm bg-white hover:bg-gray-50 transition-colors'
                >
                  Back
                </button>
                <button
                  onClick={() => setStep(3)}
                  className='flex-1 py-2.5 px-4 rounded-sm text-fluid-sm font-medium text-white bg-primary transition-opacity hover:opacity-90'
                >
                  Continue
                </button>
              </div>
            </div>
          </div>

          {/* Step 2 — Right: Image */}
          <div className='hidden lg:flex h-full'>
            <ImagePanel />
          </div>
        </>
      ) : (
        <>
          {/* Step 3 — Left: Form */}
          <div className='flex items-center justify-center bg-white px-[clamp(1.5rem,6vw,4rem)] py-[clamp(3rem,8vh,5rem)]'>
            <div className='w-full max-w-sm'>
              <p className='text-fluid-xs font-semibold tracking-widest text-gray-400 uppercase mb-2'>
                Step 2/3
              </p>
              <h1 className='text-fluid-2xl font-semibold text-heading leading-snug mb-2'>
                Tell us about your
                <br />
                organization
              </h1>
              <p className='text-fluid-base text-subheading mb-7 leading-relaxed'>
                We use this information to personalize your AI maturity analysis
                and evaluate external AI signals for your organization.
              </p>

              <div className='mb-4'>
                <label className='block text-fluid-sm font-medium text-gray-700 mb-1.5'>
                  Organization name
                </label>
                <input
                  type='text'
                  className='w-full border border-gray-300 rounded-sm px-3 py-2 text-fluid-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent'
                />
              </div>

              <div className='mb-7'>
                <label className='block text-fluid-sm font-medium text-gray-700 mb-1.5'>
                  Organization website
                </label>
                <input
                  type='url'
                  className='w-full border border-gray-300 rounded-sm px-3 py-2 text-fluid-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent'
                />
                <p className='text-fluid-xs text-subheading mt-1.5'>
                  Used to analyze public AI signals such as hiring activity and
                  AI visibility.
                </p>
              </div>

              <div className='flex gap-3'>
                <button
                  onClick={() => setStep(2)}
                  className='flex-1 border border-gray-300 text-gray-700 font-medium py-2.5 px-4 rounded-sm text-fluid-sm bg-white hover:bg-gray-50 transition-colors'
                >
                  Back
                </button>
                <button
                  onClick={() => setStep(4)}
                  className='flex-1 py-2.5 px-4 rounded-sm text-fluid-sm font-medium text-white bg-primary transition-opacity hover:opacity-90'
                >
                  Continue
                </button>
              </div>
            </div>
          </div>

          {/* Step 3 — Right: Image */}
          <div className='hidden lg:flex h-full'>
            <ImagePanel />
          </div>
        </>
      )}
    </div>
  );
}
