import { useRef, useState } from 'react';
import { assetUrl } from '../assetUrl';
import { navigation } from '../navigation';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const menuButton = useRef(null);

  function closeOnEscape(event) {
    if (event.key === 'Escape' && isOpen) {
      setIsOpen(false);
      menuButton.current.focus();
    }
  }

  return (
    <header>
      <nav
        aria-label="Main navigation"
        onKeyDown={closeOnEscape}
        className="relative flex items-center justify-between py-8 px-4 md:px-8 max-w-7xl mx-auto"
      >
        <a href="#top" className="flex items-center shrink-0 z-50">
          <img src={assetUrl('logo.svg')} alt="Positivus home" className="h-8 md:h-10" />
        </a>

        <button
          ref={menuButton}
          type="button"
          className="block lg:hidden text-[#191A23] p-2 z-50"
          onClick={() => setIsOpen((open) => !open)}
          aria-label="Toggle menu"
          aria-expanded={isOpen}
          aria-controls="main-menu"
        >
          <svg aria-hidden="true" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            {isOpen ? (
              <path d="M18 6 6 18M6 6l12 12" />
            ) : (
              <path d="M3 6h18M3 12h18M3 18h18" />
            )}
          </svg>
        </button>

        <div
          id="main-menu"
          className={`${isOpen ? 'flex' : 'hidden'} absolute top-[90px] left-4 right-4 z-40 flex-col gap-6 rounded-[30px] border border-[#191A23] bg-white p-8 text-xl shadow-[0_5px_0_#191A23] lg:static lg:flex lg:flex-1 lg:flex-row lg:items-center lg:justify-end lg:gap-8 lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0 lg:text-lg lg:shadow-none xl:gap-10`}
        >
          {navigation.map(({ label, href }) => (
            href ? (
              <a
                key={label}
                href={href}
                onClick={() => setIsOpen(false)}
                className="hover:underline underline-offset-4"
              >
                {label}
              </a>
            ) : (
              <span key={label} aria-disabled="true" title="Unavailable in this demo" className="text-gray-500">{label}</span>
            )
          ))}

          <a
            href="#contact"
            onClick={() => setIsOpen(false)}
            className="border border-[#191A23] px-8 py-5 lg:py-4 rounded-[14px] hover:bg-[#191A23] hover:text-white transition-colors text-center mt-2 lg:mt-0"
          >
            Request a quote
          </a>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
