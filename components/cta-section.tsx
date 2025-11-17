export default function CTASection() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-6 py-10 md:px-10 lg:py-20 2xl:px-20">
        <div className="rounded-2xl bg-gray-900 bg-gradient-to-br from-blue-950/40 to-purple-950/40 px-5 py-10 text-white shadow-lg shadow-blue-500/20 lg:flex lg:flex-row lg:items-center lg:gap-10 lg:p-12 xl:p-20">
          <div className="mb-10 text-center lg:mb-0 lg:w-full lg:text-left">
            <h2 className="mb-6 text-3xl font-semibold md:text-4xl">
              Ready to get started?
            </h2>
            <p className="text-base text-gray-300 md:text-lg">
              See Dopple in action—book your personalized demo today.
            </p>
          </div>
          <div className="lg:w-54 lg:flex-shrink-0">
            <a
              href="#"
              className="mb-2.5 flex h-auto w-full items-center justify-center gap-2.5 rounded-lg bg-gradient-to-r from-orange-600 to-orange-500 px-4 py-3.5 font-medium text-white shadow-lg shadow-orange-500/30 transition-transform hover:scale-[0.98] lg:w-54"
            >
              Get a Demo
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M1.33337 8H14.6667"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M9.33337 2.66666L14.6667 8L9.33337 13.3333"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
            <a
              href="#"
              className="flex h-auto w-full items-center justify-center gap-2.5 rounded-lg bg-white px-4 py-3.5 font-medium text-gray-900 shadow-lg transition-transform hover:scale-[0.98] lg:w-54"
            >
              Learn More
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M1.33337 8H14.6667"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M9.33337 2.66666L14.6667 8L9.33337 13.3333"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
