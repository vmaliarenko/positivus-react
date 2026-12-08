import { useState } from 'react';
import { navigation } from '../navigation';
import { assetUrl } from '../assetUrl';

const Footer = () => {
  const [submitted, setSubmitted] = useState(false);

  function handleSubscribe(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <footer className="px-4 md:px-8 max-w-7xl mx-auto mt-10">
      <div className="bg-[#191A23] rounded-tl-[40px] rounded-tr-[40px] pt-14 pb-8 px-6 min-[375px]:px-10 md:px-16 text-white flex flex-col gap-12">

        <div className="flex flex-col lg:flex-row justify-between items-center gap-8">

          <img src={assetUrl('logo-white.svg')} alt="Positivus" className="h-8" />

          <nav aria-label="Footer navigation" className="flex flex-wrap justify-center gap-6 xl:gap-10">
            {navigation.map(({ label, href }) => (
              href ? (
                <a key={label} href={href} className="text-base underline hover:text-[#B9FF66]">
                  {label}
                </a>
              ) : (
                <span key={label} aria-disabled="true" title="Unavailable in this demo" className="text-base text-gray-400">
                  {label}
                </span>
              )
            ))}
          </nav>

          <div aria-hidden="true" className="flex gap-4 opacity-60">

            <span>
              <svg aria-hidden="true" width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="15" cy="15" r="15" fill="white"/>
                <path d="M10.5 21H7.5V11.5H10.5V21ZM9 10.2C8.1 10.2 7.3 9.4 7.3 8.5C7.3 7.6 8.1 6.8 9 6.8C9.9 6.8 10.7 7.6 10.7 8.5C10.7 9.4 9.9 10.2 9 10.2ZM22.5 21H19.5V16.4C19.5 15.3 19.5 13.9 18 13.9C16.5 13.9 16.3 15.1 16.3 16.3V21H13.3V11.5H16.1V12.8H16.2C16.6 12 17.6 11.3 18.9 11.3C21.8 11.3 22.5 13.2 22.5 15.6V21Z" fill="#191A23"/>
              </svg>
            </span>

            <span>
              <svg aria-hidden="true" width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="15" cy="15" r="15" fill="white"/>
                <path d="M17.5 16.5L18 13.5H15V11.5C15 10.7 15.4 9.9 16.6 9.9H18V7.4C17.4 7.3 16.6 7.1 15.7 7.1C13.4 7.1 11.9 8.5 11.9 11.1V13.5H9V16.5H11.9V24C12.6 24.1 13.3 24.1 14 24.1C14.7 24.1 15.4 24 16.1 23.9V16.5H17.5Z" fill="#191A23"/>
              </svg>
            </span>

            <span>
              <svg aria-hidden="true" width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="15" cy="15" r="15" fill="white"/>
                <path d="M22.5 10.8C21.9 11.1 21.3 11.3 20.6 11.4C21.3 11 21.8 10.3 22.1 9.5C21.4 9.9 20.7 10.2 19.9 10.3C19.3 9.6 18.4 9.2 17.4 9.2C15.5 9.2 14 10.7 14 12.6C14 12.9 14.1 13.1 14.1 13.4C11.3 13.3 8.8 11.9 7.1 9.9C6.8 10.4 6.7 11 6.7 11.7C6.7 12.9 7.3 13.9 8.2 14.5C7.7 14.5 7.2 14.3 6.7 14.1C6.7 15.7 7.8 17 9.3 17.3C9 17.4 8.7 17.4 8.4 17.4C8.2 17.4 8 17.4 7.8 17.3C8.2 18.6 9.4 19.6 10.9 19.6C9.8 20.5 8.3 21 6.7 21C6.4 21 6.1 21 5.8 20.9C7.3 21.9 9.1 22.5 11 22.5C17.3 22.5 20.7 17.3 20.7 12.8V12.3C21.4 11.8 22 11.4 22.5 10.8Z" fill="#191A23"/>
              </svg>
            </span>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row justify-between items-start gap-10">

          <div className="flex min-w-0 flex-col gap-4">
            <span className="bg-[#B9FF66] text-[#191A23] px-2 py-0.5 rounded-md font-medium self-start">
              Sample contact details
            </span>
            <div className="text-base font-normal flex flex-col gap-3">
              <p className="break-words">Email: info@positivus.example</p>
              <p>Phone: 555-567-8901</p>
              <p>
                Address: 1234 Main St<br />
                Moonstone City, Stardust State 12345
              </p>
            </div>
          </div>

          <form
            aria-label="Newsletter demo"
            aria-describedby="newsletter-note"
            onSubmit={handleSubscribe}
            onChange={() => setSubmitted(false)}
            className="bg-[#292A32] p-6 min-[375px]:p-8 md:p-10 rounded-2xl w-full min-w-0 lg:w-auto"
          >
            <div className="flex flex-col sm:flex-row gap-4">
              <label htmlFor="newsletter-email" className="sr-only">Newsletter email</label>
              <input
                id="newsletter-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="Email"
                required
                className="min-w-0 flex-1 px-6 py-4 rounded-xl border border-white bg-transparent text-white font-normal placeholder:text-gray-400"
              />
              <button type="submit" className="bg-[#B9FF66] text-[#191A23] px-4 sm:px-8 py-4 rounded-xl font-normal hover:bg-white transition-colors">
                Subscribe to news
              </button>
            </div>
            <p id="newsletter-note" className="mt-4 text-sm text-gray-200">
              Try a sample email. It stays on this page.
            </p>
            <p role="status" className={submitted ? 'mt-4 text-sm' : 'sr-only'}>
              {submitted && 'Portfolio demo complete. Your email stayed on this page.'}
            </p>
          </form>

        </div>

        <hr className="border-t border-gray-600" />

        <div className="flex flex-wrap gap-x-10 gap-y-3 text-sm font-normal">
          <p>
            Original design by{' '}
            <a href="https://www.figma.com/community/file/1230604708032389430/positivus-landing-page-design" className="underline hover:text-[#B9FF66]">Olga Averchenko</a>
            {' · '}
            <a href="https://creativecommons.org/licenses/by/4.0/" className="underline hover:text-[#B9FF66]">CC BY 4.0</a>
          </p>
          <span aria-disabled="true" className="text-gray-400" title="Privacy policy unavailable in this demo">Privacy Policy</span>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
