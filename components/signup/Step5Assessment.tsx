'use client';

import { useState } from 'react';
import ImagePanel from './ImagePanel';

type AssessmentType = 'self' | 'voice';

interface Props {
  onStart: () => void;
  onBack: () => void;
}

function DocumentIcon() {
  return (
    <svg width='28' height='28' viewBox='0 0 28 28' fill='none' xmlns='http://www.w3.org/2000/svg'>
      <rect x='5' y='3' width='18' height='22' rx='2' stroke='currentColor' strokeWidth='1.5' />
      <path d='M9 9h10M9 13h10M9 17h6' stroke='currentColor' strokeWidth='1.5' strokeLinecap='round' />
    </svg>
  );
}

function MicIcon() {
  return (
    <svg width='28' height='28' viewBox='0 0 28 28' fill='none' xmlns='http://www.w3.org/2000/svg'>
      <rect x='10' y='2' width='8' height='14' rx='4' stroke='currentColor' strokeWidth='1.5' />
      <path
        d='M5 14c0 4.97 4.03 9 9 9s9-4.03 9-9'
        stroke='currentColor'
        strokeWidth='1.5'
        strokeLinecap='round'
      />
      <line x1='14' y1='23' x2='14' y2='26' stroke='currentColor' strokeWidth='1.5' strokeLinecap='round' />
    </svg>
  );
}

export default function Step5Assessment({ onStart, onBack }: Props) {
  const [assessmentType, setAssessmentType] = useState<AssessmentType>('voice');

  return (
    <div className='min-h-screen lg:h-screen grid grid-cols-1 lg:grid-cols-[40%_60%]'>
      {/* Left: Form */}
      <div className='flex items-center justify-center bg-white px-[clamp(1.5rem,6vw,4rem)] py-[clamp(3rem,8vh,5rem)]'>
        <div className='w-full max-w-sm'>
          <h1 className='text-fluid-2xl font-semibold text-heading leading-snug mb-2'>
            How do you want to run your maturity assessment?
          </h1>
          <p className='text-fluid-base text-subheading mb-7 leading-relaxed'>
            Choose the format that works best for you and your team.
          </p>

          <div className='space-y-3 mb-3'>
            {/* Self Assessment */}
            <button
              type='button'
              onClick={() => setAssessmentType('self')}
              className={`w-full flex items-center gap-4 rounded-lg border-2 p-4 text-left transition-colors ${
                assessmentType === 'self'
                  ? 'border-primary bg-primary/5'
                  : 'border-gray-200 bg-white hover:border-gray-300'
              }`}
            >
              <span
                className={`shrink-0 ${assessmentType === 'self' ? 'text-primary' : 'text-gray-500'}`}
              >
                <DocumentIcon />
              </span>
              <div>
                <p className='text-fluid-sm font-semibold text-heading'>Self Assessment</p>
                <p className='text-fluid-xs text-subheading mt-0.5'>
                  Answer questions at your own pace in written form.
                </p>
              </div>
              <span
                className={`ml-auto h-4 w-4 rounded-full border-2 shrink-0 flex items-center justify-center ${
                  assessmentType === 'self' ? 'border-primary' : 'border-gray-300'
                }`}
              >
                {assessmentType === 'self' && (
                  <span className='h-2 w-2 rounded-full bg-primary block' />
                )}
              </span>
            </button>

            {/* Voice Assessment */}
            <button
              type='button'
              onClick={() => setAssessmentType('voice')}
              className={`w-full flex items-center gap-4 rounded-lg border-2 p-4 text-left transition-colors ${
                assessmentType === 'voice'
                  ? 'border-primary bg-primary/5'
                  : 'border-gray-200 bg-white hover:border-gray-300'
              }`}
            >
              <span
                className={`shrink-0 ${assessmentType === 'voice' ? 'text-primary' : 'text-gray-500'}`}
              >
                <MicIcon />
              </span>
              <div className='flex-1'>
                <div className='flex items-center gap-2'>
                  <p className='text-fluid-sm font-semibold text-heading'>Voice Assessment</p>
                  <span className='text-[0.6rem] font-bold tracking-widest uppercase bg-primary text-white px-1.5 py-0.5 rounded-full'>
                    New
                  </span>
                </div>
                <p className='text-fluid-xs text-subheading mt-0.5'>
                  Complete the assessment through a guided voice conversation.
                </p>
              </div>
              <span
                className={`ml-auto h-4 w-4 rounded-full border-2 shrink-0 flex items-center justify-center ${
                  assessmentType === 'voice' ? 'border-primary' : 'border-gray-300'
                }`}
              >
                {assessmentType === 'voice' && (
                  <span className='h-2 w-2 rounded-full bg-primary block' />
                )}
              </span>
            </button>
          </div>

          <p className='text-fluid-xs text-subheading mb-7 text-center'>
            The assessment covers 6 dimensions of AI maturity across your organization.
          </p>

          <div className='flex gap-3'>
            <button
              onClick={onBack}
              className='flex-1 border border-gray-300 text-gray-700 font-medium py-2.5 px-4 rounded-sm text-fluid-sm bg-white hover:bg-gray-50 transition-colors'
            >
              Back
            </button>
            <button
              onClick={onStart}
              className='flex-1 py-2.5 px-4 rounded-sm text-fluid-sm font-medium text-white bg-primary transition-opacity hover:opacity-90'
            >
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
