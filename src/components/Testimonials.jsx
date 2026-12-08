import { assetUrl } from '../assetUrl';
import { useState } from 'react';

const reviews = [
  { text: '"We have been working with Positivus for the past year and have seen a significant increase in website traffic and leads as a result of their efforts. The team is professional, responsive, and truly cares about the success of our business. We highly recommend Positivus to any company looking to grow their online presence."', name: 'John Smith', role: 'Marketing Director at XYZ Corp' },
  { text: '"Positivus completely transformed our digital presence. Their data-driven approach and creative strategies drove a 180% increase in organic traffic within six months. An outstanding team that delivers real results."', name: 'Sarah Lee', role: 'CEO at BrightPath Solutions' },
  { text: '"From day one, the Positivus team understood our goals and delivered beyond expectations. Our conversion rate doubled and brand awareness grew significantly. Truly exceptional digital marketing partners."', name: 'Marcus Chen', role: 'Head of Growth at Nova Retail' },
  { text: '"Working with Positivus has been a game changer. Their PPC campaigns cut our cost-per-acquisition by 40% while growing revenue. They are strategic, transparent, and genuinely invested in our success."', name: 'Emma White', role: 'CMO at TechBridge' },
  { text: '"The Positivus team brought creativity and precision to every campaign. Our social media following grew by 60% in three months and our email open rates hit record highs. Highly recommended!"', name: 'Daniel Park', role: 'Founder at Urban Leaf Co.' }
];

const LeftArrow = ({ onClick, disabled }) => (
  <button type="button" onClick={onClick} disabled={disabled} className={`p-2 transition-opacity ${disabled ? 'cursor-default' : 'hover:opacity-60 cursor-pointer'}`} aria-label="Previous testimonial">
    <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M19 12H5M5 12L12 19M5 12L12 5" stroke={disabled ? "#787878" : "white"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  </button>
);

const RightArrow = ({ onClick, disabled }) => (
  <button type="button" onClick={onClick} disabled={disabled} className={`p-2 transition-opacity ${disabled ? 'cursor-default' : 'hover:opacity-60 cursor-pointer'}`} aria-label="Next testimonial">
    <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M5 12H19M19 12L12 19M19 12L12 5" stroke={disabled ? "#787878" : "white"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  </button>
);

const ReviewCard = ({ review, isActive, isMobile }) => (
  <div aria-hidden={!isActive || undefined} className={`${isMobile ? 'w-full' : 'w-[606px] h-[335px]'} flex flex-col shrink-0 motion-safe:transition-opacity duration-500 ${isActive ? 'opacity-100' : 'opacity-[.55] blur-[1px]'}`}>

    <div className={`border border-[#B9FF66] rounded-[45px] ${isMobile ? 'p-8' : 'p-[50px]'} bg-[#191A23] ${isMobile ? 'h-auto' : 'h-[266px]'} relative`}>
      <p className={`text-white font-normal leading-relaxed relative z-20 ${isMobile ? 'text-base' : 'text-lg'}`}>
        {review.text}
      </p>
      <div className={`absolute -bottom-[21px] ${isMobile ? 'left-[40px]' : 'left-[70px]'} w-10 h-10 bg-[#191A23] border-b border-r border-[#B9FF66] transform rotate-45 z-10`}></div>
    </div>

    <div className={`${isMobile ? 'pl-[60px]' : 'pl-[90px]'} pt-[40px]`}>
      <p className={`text-[#B9FF66] font-medium ${isMobile ? 'text-lg' : 'text-xl'}`}>{review.name}</p>
      <p className={`text-white font-normal mt-1 ${isMobile ? 'text-sm' : 'text-base'}`}>{review.role}</p>
    </div>

  </div>
);

const Testimonials = () => {
  const [active, setActive] = useState(0);
  const total = reviews.length;

  const prev = () => setActive((curr) => Math.max(0, curr - 1));
  const next = () => setActive((curr) => Math.min(total - 1, curr + 1));

  return (
    <section id="testimonials" aria-labelledby="testimonials-title" className="py-10 md:py-20 px-4 md:px-8 xl:px-[100px] max-w-[1440px] mx-auto overflow-hidden">

      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-10 mb-10 md:mb-[80px]">
        <h2 id="testimonials-title" className="text-4xl font-medium bg-[#B9FF66] px-3 py-1 rounded-[14px] shrink-0">Testimonials</h2>
        <p className="text-base font-normal text-[#191A23] max-w-md leading-snug">
          Hear from Our Satisfied Clients: Read Our Testimonials to Learn More about Our Digital Marketing Services
        </p>
      </div>

      <p className="sr-only" role="status">
        Testimonial {active + 1} of {total}, {reviews[active].name}
      </p>

      <div className="hidden md:flex flex-col items-center bg-[#191A23] rounded-[45px] w-full h-[625px] pt-[84px] relative overflow-hidden">
        <div className="w-full relative h-[335px]">
          <div
            className="absolute left-1/2 flex gap-[50px] motion-safe:transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(calc(-303px - ${active * 656}px))` }}
          >
            {reviews.map((review, i) => (
              <ReviewCard key={i} review={review} isActive={active === i} isMobile={false} />
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between w-[564px] max-w-full px-2 mt-[124px]">
          <LeftArrow onClick={prev} disabled={active === 0} />
          <div className="flex items-center gap-[18px]">
            {reviews.map((_, i) => (
              <button type="button" key={i} onClick={() => setActive(i)} className="grid size-6 place-items-center" aria-label={`Go to slide ${i + 1}`} aria-current={i === active ? true : undefined}>
                <img src={assetUrl(i === active ? "vector-green.svg" : "vector-white.svg")} alt="" className="w-[14px] h-[14px]" />
              </button>
            ))}
          </div>
          <RightArrow onClick={next} disabled={active === total - 1} />
        </div>
      </div>

      <div className="md:hidden bg-[#191A23] rounded-[40px] p-6 pt-12 pb-10 w-full relative">
        <ReviewCard review={reviews[active]} isActive={true} isMobile={true} />

        <div className="flex items-center justify-between w-full mt-12 min-[375px]:px-2">
          <LeftArrow onClick={prev} disabled={active === 0} />
          <div className="flex items-center gap-3">
            {reviews.map((_, i) => (
              <button type="button" key={i} onClick={() => setActive(i)} className="grid size-6 place-items-center" aria-label={`Go to slide ${i + 1}`} aria-current={i === active ? true : undefined}>
                <img src={assetUrl(i === active ? "vector-green.svg" : "vector-white.svg")} alt="" className="w-3 h-3" />
              </button>
            ))}
          </div>
          <RightArrow onClick={next} disabled={active === total - 1} />
        </div>
      </div>

    </section>
  );
};

export default Testimonials;
