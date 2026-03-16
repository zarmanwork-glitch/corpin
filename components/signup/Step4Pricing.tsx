interface PlanProps {
  name: string;
  price: string;
  period?: string;
  description: string;
  features: string[];
  cta: string;
  popular?: boolean;
  onSelect: () => void;
}

function PlanCard({ name, price, period, description, features, cta, popular, onSelect }: PlanProps) {
  return (
    <div
      className={`relative flex flex-col rounded-lg border-2 p-7 ${
        popular ? 'border-primary' : 'border-gray-200'
      }`}
    >
      {popular && (
        <div className='absolute -top-3.5 left-1/2 -translate-x-1/2'>
          <span className='bg-primary text-white text-[0.65rem] font-semibold tracking-widest uppercase px-3 py-1 rounded-full'>
            Popular
          </span>
        </div>
      )}

      <div className='mb-5'>
        <h3 className='text-fluid-lg font-semibold text-heading mb-1'>{name}</h3>
        <div className='flex items-baseline gap-1 mb-2'>
          <span className='text-fluid-display font-semibold text-heading'>{price}</span>
          {period && <span className='text-fluid-sm text-subheading'>{period}</span>}
        </div>
        <p className='text-fluid-sm text-subheading leading-relaxed'>{description}</p>
      </div>

      <ul className='flex-1 space-y-2.5 mb-7'>
        {features.map((f) => (
          <li key={f} className='flex items-start gap-2 text-fluid-sm text-gray-700'>
            <svg
              className='mt-0.5 shrink-0 text-primary'
              width='16'
              height='16'
              viewBox='0 0 16 16'
              fill='none'
            >
              <path
                d='M13.5 4.5L6.5 11.5L3 8'
                stroke='currentColor'
                strokeWidth='1.5'
                strokeLinecap='round'
                strokeLinejoin='round'
              />
            </svg>
            {f}
          </li>
        ))}
      </ul>

      <button
        onClick={onSelect}
        className={`w-full py-2.5 rounded-sm text-fluid-sm font-medium transition-opacity hover:opacity-90 ${
          popular
            ? 'bg-primary text-white'
            : 'border border-gray-300 text-gray-700 bg-white hover:bg-gray-50'
        }`}
      >
        {cta}
      </button>
    </div>
  );
}

interface Props {
  onNext: () => void;
  onBack: () => void;
}

export default function Step4Pricing({ onNext, onBack }: Props) {
  const plans: PlanProps[] = [
    {
      name: 'Free',
      price: '0 CHF',
      description: 'Get started and explore your AI readiness at no cost.',
      features: [
        '1 maturity assessment',
        'Basic AI readiness report',
        'Self-assessment only',
        'Email support',
      ],
      cta: 'Continue for free',
      onSelect: onNext,
    },
    {
      name: 'Premium',
      price: '299 CHF',
      period: '/ month',
      description: 'Full access to AI maturity tools for growing organizations.',
      features: [
        'Unlimited assessments',
        'Voice & self assessment',
        'Advanced benchmarking',
        'AI signal monitoring',
        'Priority support',
      ],
      cta: 'Get Premium Plan',
      popular: true,
      onSelect: onNext,
    },
    {
      name: 'Scale',
      price: '599 CHF',
      period: '/ month',
      description: 'Enterprise-grade AI maturity analysis for large teams.',
      features: [
        'Everything in Premium',
        'Multi-team management',
        'Custom integrations',
        'Dedicated account manager',
        'SLA & compliance support',
      ],
      cta: 'Get Scale Plan',
      onSelect: onNext,
    },
  ];

  return (
    <div className='min-h-screen bg-white flex flex-col'>
      <div className='flex-1 flex flex-col items-center justify-center px-[clamp(1.5rem,6vw,4rem)] py-[clamp(3rem,8vh,5rem)]'>
        <div className='w-full max-w-5xl'>
          <p className='text-fluid-xs font-semibold tracking-widest text-gray-400 uppercase mb-2 text-center'>
            Step 3/3
          </p>
          <h1 className='text-fluid-display font-semibold text-heading text-center mb-2'>
            Choose your plan
          </h1>
          <p className='text-fluid-base text-subheading text-center mb-10 leading-relaxed'>
            Start for free or unlock powerful features to accelerate your AI maturity journey.
          </p>

          <div className='grid grid-cols-1 md:grid-cols-3 gap-6 mb-10'>
            {plans.map((plan) => (
              <PlanCard key={plan.name} {...plan} />
            ))}
          </div>

          <div className='text-center'>
            <button
              onClick={onBack}
              className='text-fluid-sm text-subheading underline underline-offset-2 hover:text-heading transition-colors'
            >
              Back
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
