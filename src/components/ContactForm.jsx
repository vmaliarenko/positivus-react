import { useState } from 'react';
import { assetUrl } from '../assetUrl';

const ContactForm = () => {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <section id="contact" tabIndex={-1} className="py-10 md:py-20 px-4 md:px-8 xl:px-[100px] max-w-[1440px] mx-auto relative">

      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-10 mb-10 md:mb-[80px] relative z-10">
        <h2 id="contact-title" className="text-4xl font-medium bg-[#B9FF66] px-3 py-1 rounded-[14px] shrink-0">Contact Us</h2>
        <p id="contact-note" className="text-base font-normal text-[#191A23] max-w-xs leading-snug">
          Try the demo form with sample details. Messages stay on this page.
        </p>
      </div>

      <div className="bg-[#F3F3F3] rounded-[45px] overflow-hidden flex relative lg:min-h-[773px] px-6 py-10 md:px-12 lg:pt-[60px] lg:pl-[100px] lg:pb-[80px]">

        <div className="w-full md:max-w-[556px] md:mx-auto lg:mx-0 relative z-20 flex flex-col justify-center">
          <form aria-labelledby="contact-title" aria-describedby="contact-note" onSubmit={handleSubmit} onChange={() => setSubmitted(false)} className="flex flex-col gap-6">

            <fieldset className="flex flex-wrap gap-x-8 gap-y-3 mb-2">
              <legend className="sr-only">Reason for contacting us</legend>
              <label className="flex items-center gap-3 cursor-pointer">
                <input type="radio" name="contactType" value="sayHi" defaultChecked className="w-6 h-6 accent-[#B9FF66]" />
                <span className="text-lg font-normal text-[#191A23]">Say Hi</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <input type="radio" name="contactType" value="getQuote" className="w-6 h-6 accent-[#B9FF66]" />
                <span className="text-lg font-normal text-[#191A23]">Get a Quote</span>
              </label>
            </fieldset>

            <div className="flex flex-col gap-2">
              <label htmlFor="contact-name" className="text-base font-normal text-[#191A23]">Name</label>
              <input type="text" id="contact-name" name="name" autoComplete="name" placeholder="Name" className="px-6 py-4 rounded-[14px] border border-gray-300 bg-white text-base font-normal text-[#191A23]" />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="contact-email" className="text-base font-normal text-[#191A23]">Email*</label>
              <input type="email" id="contact-email" name="email" autoComplete="email" required placeholder="Email" className="px-6 py-4 rounded-[14px] border border-gray-300 bg-white text-base font-normal text-[#191A23]" />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="contact-message" className="text-base font-normal text-[#191A23]">Message*</label>
              <textarea rows="6" id="contact-message" name="message" required placeholder="Message" className="px-6 py-4 rounded-[14px] border border-gray-300 bg-white text-base font-normal text-[#191A23] resize-none" />
            </div>

            <button type="submit" className="w-full bg-[#191A23] text-white py-5 rounded-[14px] text-lg font-normal hover:bg-gray-800 transition-colors mt-4">
              Send Message
            </button>
            <p role="status" className={submitted ? 'text-sm' : 'sr-only'}>
              {submitted && 'Portfolio demo complete. Your message stayed on this page.'}
            </p>
          </form>
        </div>

        <div className="hidden lg:block absolute inset-0 pointer-events-none z-10 origin-right lg:scale-[.65] xl:scale-[.85] min-[1360px]:scale-100">
           <img
             src={assetUrl('lines.svg')}
             alt=""
             className="absolute max-w-none"
             style={{ width: '650px', height: '648px', top: '63px', right: '-325px' }}
           />
           <img
             src={assetUrl('black-star.svg')}
             alt=""
             className="absolute max-w-none"
             style={{ width: '253px', height: '253px', top: '187px', right: '105px' }}
           />
           <img
             src={assetUrl('green-star.svg')}
             alt=""
             className="absolute max-w-none"
             style={{ width: '141px', height: '141px', top: '466px', right: '247px' }}
           />
        </div>

      </div>
    </section>
  );
};

export default ContactForm;
