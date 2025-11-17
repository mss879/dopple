const features = [
  {
    image: '/pic01.24f78567.svg',
    title: 'Modern data utilization for AI workloads',
    description: 'Take advantage of your unused data, without expensive data science & engineering resources.',
  },
  {
    image: '/pic02.2c8d0736.svg',
    title: 'Purpose-built models for growth use cases',
    description: 'Move beyond outdated, rule-based segmentation with intelligent, self-optimizing ML models.',
  },
  {
    image: '/pic03.ba79c9a0.svg',
    title: 'Continuously optimized experiences',
    description: 'Use agentic copilots to create, analyze, and refine journeys that adapt to real-time user behavior.',
  },
];

export default function OrchestrateSection() {
  return (
    <section className="bg-black bg-no-repeat bg-top lg:bg-[url('/circle.svg')]">
      <div className="bg-no-repeat bg-top-left lg:bg-[url('/wave-1.svg')]">
        <div className="mx-auto max-w-6xl px-6 pt-10 md:px-10 lg:pt-20 2xl:px-20">
          <header className="mb-16 text-center lg:mx-auto lg:w-2/3">
            <h2 className="mb-6 text-3xl font-semibold text-white md:text-4xl">
              Seamlessly orchestrate adaptive,
              <br /> hyper‑personalized journeys.
            </h2>
            <p className="text-base text-gray-300 md:text-lg">
              Marketing and product teams at large enterprises leverage Dopple to harness
              <br /> all of their first-party data and seamlessly orchestrate 1:1 customer journeys.
            </p>
          </header>

          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {features.map((feature) => (
              <div key={feature.title} className="flex flex-col lg:pb-14">
                <div className="mb-10 rounded-2xl border border-gray-800 bg-gradient-radial from-gray-900/50 to-black/50">
                  <img
                    src={feature.image}
                    alt=""
                    loading="lazy"
                    width={406}
                    height={298}
                    className="relative w-full"
                  />
                </div>
                <h3 className="mb-6 text-xl font-semibold text-white">{feature.title}</h3>
                <p className="text-gray-300">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
