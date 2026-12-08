import { useState } from 'react';

const steps = [
  { num: '01', title: 'Consultation', body: 'During the initial consultation, we will discuss your business goals and objectives, target audience, and current marketing efforts. This will allow us to understand your needs and tailor our services to best fit your requirements.' },
  { num: '02', title: 'Research and Strategy Development', body: 'We conduct thorough research to identify industry trends, competitor strategies, and keyword opportunities to build a comprehensive digital marketing roadmap.' },
  { num: '03', title: 'Implementation', body: 'Our team begins executing the strategy across the chosen channels, setting up campaigns, optimizing website content, and building necessary creative assets.' },
  { num: '04', title: 'Monitoring and Optimization', body: 'We continuously track performance metrics and make data-driven adjustments to ensure campaigns remain effective and maximize your return on investment.' },
  { num: '05', title: 'Reporting and Communication', body: 'You receive transparent, regular reports detailing campaign performance, key insights, and actionable recommendations for the upcoming period.' },
  { num: '06', title: 'Continual Improvement', body: 'We constantly test new ideas, refine strategies, and scale successful tactics to drive long-term business growth for your company.' },
];

const PlusIcon = () => (
  <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none">
    <line x1="8" y1="1" x2="8" y2="15" stroke="#191A23" strokeWidth="2" strokeLinecap="round" />
    <line x1="1" y1="8" x2="15" y2="8" stroke="#191A23" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const MinusIcon = () => (
  <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none">
    <line x1="1" y1="8" x2="15" y2="8" stroke="#191A23" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const WorkingProcess = () => {
  const [open, setOpen] = useState(0);

  return (
    <section className="py-16 md:py-20 px-4 md:px-8 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 mb-12 md:mb-16">
        <h2 className="text-4xl font-medium bg-[#B9FF66] px-3 py-1 rounded-lg shrink-0">Our Working Process</h2>
        <p className="text-base font-normal text-[#191A23] max-w-xs leading-snug">
          Step-by-Step Guide to Achieving Your Business Goals
        </p>
      </div>

      <div className="flex flex-col gap-6">
        {steps.map((step, i) => {
          const isOpen = open === i;
          return (
            <div
              key={step.num}
              className={`border border-[#191A23] rounded-[40px] px-6 sm:px-8 md:px-12 py-8 shadow-[0_5px_0_#191A23] motion-safe:transition-colors ${
                isOpen ? 'bg-[#B9FF66]' : 'bg-[#F3F3F3]'
              }`}
            >
              <h3>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`step-${step.num}`}
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  className="flex w-full items-center justify-between gap-4 text-left rounded-md"
                >
                  <span className="flex items-center gap-4 sm:gap-6 min-w-0">
                    <span className="text-4xl md:text-5xl font-medium text-[#191A23] shrink-0">{step.num}</span>
                    <span className="text-lg sm:text-xl md:text-2xl font-medium text-[#191A23] leading-tight">{step.title}</span>
                  </span>
                  <span className="w-[46px] h-[46px] rounded-full border border-[#191A23] bg-[#F3F3F3] flex items-center justify-center shrink-0">
                    {isOpen ? <MinusIcon /> : <PlusIcon />}
                  </span>
                </button>
              </h3>

              <div id={`step-${step.num}`} hidden={!isOpen} className="mt-6 pt-6 border-t border-[#191A23]">
                <p className="text-base font-normal text-[#191A23] leading-relaxed">{step.body}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default WorkingProcess;
