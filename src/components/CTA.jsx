import { assetUrl } from '../assetUrl';

const CTA = () => {
  return (
    <section className="py-10 md:py-20 px-4 md:px-8 xl:px-[100px] max-w-[1440px] mx-auto relative">
      <div className="bg-[#F3F3F3] rounded-[45px] flex items-center md:min-h-[347px] px-8 py-12 md:px-[60px] relative overflow-hidden md:overflow-visible">

        <div className="w-full md:max-w-[50%] lg:w-[500px] flex flex-col items-start gap-6 z-10 relative">
          <h2 className="text-3xl font-medium text-[#191A23]">Let&apos;s make things happen</h2>
          <p className="text-lg font-normal text-[#191A23]">
            Contact us today to learn more about how our digital marketing services can help your business grow and succeed online.
          </p>
          <a href="#contact" className="bg-[#191A23] text-white px-8 py-5 rounded-[14px] text-lg font-normal hover:opacity-80 transition-opacity mt-2">
            Get your free proposal
          </a>
        </div>

        <div className="hidden md:block absolute right-[40px] xl:right-[60px] w-[42%] max-w-[494px] top-1/2 -translate-y-1/2 pointer-events-none z-10">
          <img
            src={assetUrl('cta-illustration.svg')}
            alt=""
            className="w-full h-auto xl:h-[394px] object-contain"
          />
        </div>

      </div>
    </section>
  );
};

export default CTA;
