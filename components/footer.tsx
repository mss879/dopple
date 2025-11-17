export default function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-400">
      <div className="mx-auto max-w-6xl p-6 md:px-10 md:py-12 2xl:px-20 2xl:py-26">
        <div className="lg:flex lg:justify-between">
          <div className="mb-10 xl:mb-0">
            <strong className="mb-6 block">
              <a className="block" href="/">
                <div className="flex items-center gap-2">
                  <svg
                    aria-label="Dopple logo"
                    width="23"
                    height="23"
                    viewBox="0 0 23 23"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M3.47583 20.1794H20.2724V8.06485C18.5877 10.1245 16.0866 12.2774 12.3818 14.1505C7.86449 16.5505 5.124 18.6223 3.47583 20.1794Z"
                      fill="url(#paint0_radial_836_3542)"
                    />
                    <path
                      d="M19.0938 2.25427C17.5386 3.43805 15.022 5.0504 10.9673 7.13712C6.86497 9.24835 4.14541 11.8181 2.34721 14.2706V2.25427H19.0938Z"
                      fill="url(#paint1_radial_836_3542)"
                    />
                    <path
                      d="M22.5736 0.0751953C22.5736 0.0751953 22.5736 2.42402 11.48 8.13326C0.386331 13.8425 0 22.9248 0 22.9248C0 22.9248 1.05855 18.8957 11.8663 13.1558C22.5736 7.74691 22.5736 0.0751953 22.5736 0.0751953Z"
                      fill="url(#paint2_linear_836_3542)"
                    />
                    <g style={{ mixBlendMode: 'overlay', opacity: 0.3 }}>
                      <path
                        d="M0.0161661 22.7207C0.338765 21.3573 2.19771 15.8753 11.8763 10.8389C20.2402 6.48646 22.1099 2.43876 22.5218 0.68544C22.2674 2.6054 20.7628 8.66168 11.8663 13.1558C1.05855 18.8958 0 22.9248 0 22.9248C0 22.9248 0.00301591 22.8539 0.0161661 22.7207Z"
                        fill="black"
                        fillOpacity="0.67"
                      />
                    </g>
                    <defs>
                      <radialGradient
                        id="paint0_radial_836_3542"
                        cx="0"
                        cy="0"
                        r="1"
                        gradientUnits="userSpaceOnUse"
                        gradientTransform="translate(20.2693 1.75025) rotate(133.148) scale(24.8703 24.8145)"
                      >
                        <stop offset="0.078125" stopColor="#9C60FF" />
                        <stop offset="0.304703" stopColor="#9C60FF" />
                        <stop offset="0.714976" stopColor="#2E81FF" />
                        <stop offset="0.910282" stopColor="#0B4FFF" />
                      </radialGradient>
                      <radialGradient
                        id="paint1_radial_836_3542"
                        cx="0"
                        cy="0"
                        r="1"
                        gradientUnits="userSpaceOnUse"
                        gradientTransform="translate(20.2693 1.75025) rotate(133.148) scale(24.8703 24.8145)"
                      >
                        <stop offset="0.078125" stopColor="#9C60FF" />
                        <stop offset="0.304703" stopColor="#9C60FF" />
                        <stop offset="0.714976" stopColor="#2E81FF" />
                        <stop offset="0.910282" stopColor="#0B4FFF" />
                      </radialGradient>
                      <linearGradient
                        id="paint2_linear_836_3542"
                        x1="20.7078"
                        y1="2.86046"
                        x2="2.61735"
                        y2="15.5884"
                        gradientUnits="userSpaceOnUse"
                      >
                        <stop offset="0.106204" stopColor="#9C60FF" />
                        <stop offset="0.535608" stopColor="#488BFF" />
                        <stop offset="0.864583" stopColor="#00ADF7" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <span className="text-xl font-semibold text-white">Dopple</span>
                </div>
              </a>
            </strong>
            <p className="hidden text-sm lg:block">© 2025 Dopple. All Rights reserved.</p>
          </div>

          <ul className="grid grid-cols-2 gap-x-10 gap-y-3 text-sm sm:grid-cols-4 sm:gap-x-4 lg:flex lg:grid-cols-5 lg:justify-end lg:gap-10">
            <li className="order-1">
              <h3 className="mb-2.5 text-base font-semibold text-white">Company</h3>
              <ul className="flex flex-col gap-y-2.5">
                <li>
                  <a
                    className="inline-block p-2 transition-colors hover:text-white"
                    href="#"
                  >
                    About
                  </a>
                </li>
              </ul>
            </li>
            <li className="order-3 sm:order-2">
              <h3 className="mb-2.5 text-base font-semibold text-white">Product</h3>
              <ul className="flex flex-col gap-y-2.5">
                <li>
                  <a
                    className="inline-block p-2 transition-colors hover:text-white"
                    href="#"
                  >
                    Platform
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    target="_blank"
                    className="inline-block p-2 transition-colors hover:text-white"
                  >
                    Documentation
                  </a>
                </li>
              </ul>
            </li>
            <li className="order-2 sm:order-3">
              <h3 className="mb-2.5 text-base font-semibold text-white">Resources</h3>
              <ul className="flex flex-col gap-y-2.5">
                <li>
                  <a
                    className="inline-block p-2 transition-colors hover:text-white"
                    href="#"
                  >
                    Blog
                  </a>
                </li>
              </ul>
            </li>
            <li className="order-4">
              <h3 className="mb-2.5 text-base font-semibold text-white">Legal</h3>
              <ul className="flex flex-col gap-y-2.5">
                <li>
                  <a
                    className="inline-block p-2 transition-colors hover:text-white"
                    href="#"
                  >
                    Terms &amp; Conditions
                  </a>
                </li>
                <li>
                  <a
                    className="inline-block p-2 transition-colors hover:text-white"
                    href="#"
                  >
                    Privacy Policy
                  </a>
                </li>
              </ul>
            </li>
            <li className="order-5 col-span-2 flex items-center gap-2.5 lg:col-span-1 lg:block">
              <h3 className="text-base font-semibold text-white lg:mb-2.5">Follow Us</h3>
              <ul className="flex gap-x-2.5">
                <li>
                  <a
                    href="https://www.linkedin.com/company/dopple/"
                    target="_blank"
                    aria-label="Linkedin"
                    className="transition-opacity hover:opacity-75"
                  >
                    <svg
                      width="24"
                      height="25"
                      viewBox="0 0 24 25"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M19 3.92383C19.5304 3.92383 20.0391 4.13454 20.4142 4.50961C20.7893 4.88469 21 5.3934 21 5.92383V19.9238C21 20.4543 20.7893 20.963 20.4142 21.338C20.0391 21.7131 19.5304 21.9238 19 21.9238H5C4.46957 21.9238 3.96086 21.7131 3.58579 21.338C3.21071 20.963 3 20.4543 3 19.9238V5.92383C3 5.3934 3.21071 4.88469 3.58579 4.50961C3.96086 4.13454 4.46957 3.92383 5 3.92383H19ZM18.5 19.4238V14.1238C18.5 13.2592 18.1565 12.43 17.5452 11.8187C16.9338 11.2073 16.1046 10.8638 15.24 10.8638C14.39 10.8638 13.4 11.3838 12.92 12.1638V11.0538H10.13V19.4238H12.92V14.4938C12.92 13.7238 13.54 13.0938 14.31 13.0938C14.6813 13.0938 15.0374 13.2413 15.2999 13.5039C15.5625 13.7664 15.71 14.1225 15.71 14.4938V19.4238H18.5ZM6.88 9.48383C7.32556 9.48383 7.75288 9.30683 8.06794 8.99177C8.383 8.67671 8.56 8.24939 8.56 7.80383C8.56 6.87383 7.81 6.11383 6.88 6.11383C6.43178 6.11383 6.00193 6.29188 5.68499 6.60882C5.36805 6.92575 5.19 7.35561 5.19 7.80383C5.19 8.73383 5.95 9.48383 6.88 9.48383ZM8.27 19.4238V11.0538H5.5V19.4238H8.27Z"
                        fill="currentColor"
                      />
                    </svg>
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:info@dopple.io"
                    aria-label="Email Us"
                    className="transition-opacity hover:opacity-75"
                  >
                    <svg
                      width="24"
                      height="25"
                      viewBox="0 0 24 25"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <rect
                        x="3"
                        y="5.92383"
                        width="18"
                        height="14"
                        rx="1"
                        stroke="currentColor"
                        strokeWidth="2"
                      />
                      <path
                        d="M20 6.92383L13.2 12.0238C12.4889 12.5572 11.5111 12.5572 10.8 12.0238L4 6.92383"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                    </svg>
                  </a>
                </li>
              </ul>
            </li>
          </ul>

          <p className="mt-10 text-sm lg:hidden">© 2025 Dopple. All Rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
