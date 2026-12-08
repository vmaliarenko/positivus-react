import { assetUrl } from '../assetUrl';

const servicesData = [
  {
    title1: 'Search engine',
    title2: 'optimization',
    bg: 'bg-[#F3F3F3]',
    pillBg: 'bg-[#B9FF66]',
    textColor: 'text-[#191A23]',
    image: 'image-000.svg',
    dark: false,
  },
  {
    title1: 'Pay-per-click',
    title2: 'advertising',
    bg: 'bg-[#B9FF66]',
    pillBg: 'bg-white',
    textColor: 'text-[#191A23]',
    image: 'image-002.svg',
    dark: false,
  },
  {
    title1: 'Social Media',
    title2: 'Marketing',
    bg: 'bg-[#191A23]',
    pillBg: 'bg-white',
    textColor: 'text-white',
    image: 'image-004.svg',
    dark: true,
  },
  {
    title1: 'Email',
    title2: 'Marketing',
    bg: 'bg-[#F3F3F3]',
    pillBg: 'bg-[#B9FF66]',
    textColor: 'text-[#191A23]',
    image: 'image-006.svg',
    dark: false,
    mirror: true,
  },
  {
    title1: 'Content',
    title2: 'Creation',
    bg: 'bg-[#B9FF66]',
    pillBg: 'bg-white',
    textColor: 'text-[#191A23]',
    image: 'image-008.svg',
    dark: false,
  },
  {
    title1: 'Analytics and',
    title2: 'Tracking',
    bg: 'bg-[#191A23]',
    pillBg: 'bg-[#B9FF66]',
    textColor: 'text-white',
    image: 'image-010.svg',
    dark: true,
  },
];

const Services = () => {
  return (
    <section className="py-16 md:py-20 px-4 md:px-8 max-w-7xl mx-auto" id="services" tabIndex={-1}>
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 mb-12 md:mb-16">
        <h2 className="text-4xl font-medium bg-[#B9FF66] px-3 py-1 rounded-lg shrink-0">Services</h2>
        <p className="text-base font-normal text-[#191A23] max-w-xl leading-snug">
          At our digital marketing agency, we offer a range of services to help businesses grow and succeed online. These services include:
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {servicesData.map((service) => (
          <div
            key={service.title1}
            className={`rounded-[40px] border border-[#191A23] shadow-[0_5px_0_#191A23] p-8 md:p-[50px] lg:p-8 xl:p-[50px] flex justify-between lg:gap-4 ${service.bg}`}
          >
            <div className="flex flex-col justify-between gap-16 lg:gap-[77px] w-full lg:w-auto min-w-0">
              <h3 className="flex flex-col items-start gap-1">
                <span className={`${service.pillBg} px-2 py-0.5 rounded-md text-2xl md:text-3xl font-medium text-[#191A23] w-fit`}>
                  {service.title1}
                </span>
                <span className={`${service.pillBg} px-2 py-0.5 rounded-md text-2xl md:text-3xl font-medium text-[#191A23] w-fit`}>
                  {service.title2}
                </span>
              </h3>

              <div className="flex justify-between items-end w-full">
                <a href="#contact" aria-label={`Contact us about ${service.title1} ${service.title2}`} className="flex items-center gap-3 hover:opacity-75 transition-opacity pb-2 lg:pb-0">
                  <img src={assetUrl(service.dark ? 'arrow-white.svg' : 'arrow-dark.svg')} alt="" className="w-10 h-10 shrink-0" />
                  <span className={`text-lg font-normal hidden sm:block ${service.textColor}`}>Contact us</span>
                </a>
                <div className="block lg:hidden w-[140px] sm:w-[180px] shrink-0">
                  <img src={assetUrl(service.image)} alt="" className={`w-full h-auto object-contain ${service.mirror ? 'scale-x-[-1]' : ''}`} />
                </div>
              </div>
            </div>

            <div className="hidden lg:flex items-center justify-end w-[36%] xl:w-[210px] shrink-0">
              <img src={assetUrl(service.image)} alt="" className={`w-full h-auto object-contain ${service.mirror ? 'scale-x-[-1]' : ''}`} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;
