import { assetUrl } from '../assetUrl';

const Hero = () => {
  return (
    <section className="px-4 md:px-8 max-w-7xl mx-auto pt-10 pb-20">
      <div className="flex flex-col md:flex-row items-center justify-between gap-12">
        <div className="w-full md:w-1/2 min-w-0 flex flex-col items-start gap-8">
          <h1 className="text-5xl lg:text-[70px] font-medium leading-tight">
            Navigating the digital landscape for success
          </h1>
          <p className="text-xl font-normal text-[#191A23] md:w-4/5">
            An educational frontend recreation of a landing page for Positivus, a fictional digital marketing agency offering SEO, PPC, social media marketing, and content creation.
          </p>
          <a href="#contact" className="text-center bg-[#191A23] text-white px-8 py-5 rounded-2xl text-xl font-normal hover:bg-gray-800 transition-colors w-full md:w-auto mt-2">
            Book a consultation
          </a>
        </div>
        <div className="w-full md:w-1/2 flex justify-center md:justify-end">
           <img src={assetUrl('hero-megaphone.svg')} alt="Digital Marketing Strategy" className="w-full max-w-lg" />
        </div>
      </div>

      <div className="flex flex-wrap justify-between items-center gap-8 mt-32 grayscale">
        <img src={assetUrl('amazon.svg')} alt="Amazon" className="h-8 md:h-10 object-contain" />
        <img src={assetUrl('dribbble.svg')} alt="Dribbble" className="h-8 md:h-10 object-contain" />
        <img src={assetUrl('hubspot.svg')} alt="HubSpot" className="h-8 md:h-10 object-contain" />
        <img src={assetUrl('notion.svg')} alt="Notion" className="h-8 md:h-10 object-contain" />
        <img src={assetUrl('netflix.svg')} alt="Netflix" className="h-8 md:h-10 object-contain" />
        <img src={assetUrl('zoom.svg')} alt="Zoom" className="h-8 md:h-10 object-contain" />
      </div>
    </section>
  );
};

export default Hero;
