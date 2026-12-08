import { Fragment } from 'react';
const DiagonalArrow = () => (
  <svg aria-hidden="true" className="shrink-0" width="21" height="21" viewBox="0 0 21 21" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M1 20L20 1M20 1H5.5M20 1V15.5" stroke="#B9FF66" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const cases = [
  'For a local restaurant, we implemented a targeted PPC campaign that resulted in a 50% increase in website traffic and a 25% increase in sales.',
  'For a B2B software company, we developed an SEO strategy that resulted in a first page ranking for key keywords and a 200% increase in organic traffic.',
  'For a national retail chain, we created a social media marketing campaign that increased followers by 25% and generated a 20% increase in online sales.',
];

const CaseStudies = () => {
  return (
    <section className="py-10 md:py-20 px-4 md:px-8 xl:px-[100px] max-w-[1440px] mx-auto" id="use-cases" tabIndex={-1}>

      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-10 mb-10 md:mb-[80px]">
        <h2 className="text-4xl font-medium bg-[#B9FF66] px-3 py-1 rounded-[14px] shrink-0">Case Studies</h2>
        <p className="text-base font-normal text-[#191A23] max-w-lg leading-snug">
          Explore Real-Life Examples of Our Proven Digital Marketing Success through Our Case Studies
        </p>
      </div>

      <div className="bg-[#191A23] rounded-[45px] p-8 lg:p-[70px_60px] flex flex-col md:flex-row gap-10 md:gap-6 xl:gap-[64px]">
        {cases.map((text, i) => (
          <Fragment key={i}>
            <div className="md:flex-1 min-w-0 flex flex-col gap-6">
              <p className="text-base font-normal text-white leading-relaxed">{text}</p>

              <a href="#contact" aria-label={`Contact us about case study ${i + 1}`} className="flex items-center gap-3 text-[#B9FF66] text-xl font-normal hover:opacity-75 transition-opacity mt-auto">
                Contact us <DiagonalArrow />
              </a>
            </div>


            {i < cases.length - 1 && (
              <div aria-hidden="true" className="h-px w-full md:h-auto md:w-px bg-white opacity-30 shrink-0" />
            )}
          </Fragment>
        ))}
      </div>
    </section>
  );
};

export default CaseStudies;
