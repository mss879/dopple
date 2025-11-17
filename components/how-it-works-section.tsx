const steps = [
  {
    title: 'Seamlessly connect your data for automated transformation',
    image: '/step01.png',
    points: [
      'Connect to any of your existing data sources across your martech stack.',
      'Dopple automates LTV, pipeline propensity and data for AI models, so your data and engineering teams don\'t have to.',
      'Scale without worry. We collect billions of events monthly with ease.',
    ],
  },
  {
    title: 'Set goals and guardrails',
    image: '/step02.png',
    points: [
      'Move from creating segments for every campaign by using Dopple to dynamically personalize and deliver optimal experiences at every touchpoint.',
      'Define campaign goals, add constraints like frequency, pause criteria, and target budgets to keep AI-driven campaigns focused and balanced.',
      'Define guardrails at the level of granularity most useful for your business (e.g., prevent over-emailing those in the midst of a purchase).',
    ],
  },
  {
    title: 'Define your surface & generate variations',
    image: '/step03.png',
    points: [
      'Identify the levers in your product or marketing experiences you want to personalize (e.g., calls-to-action, images, product/feature recommendations, etching models, pricing).',
      'Roll out machine learning-trained predictive models across product surfaces or customer touchpoints (App, email, Ad), and campaigns in minutes.',
      'Leverage AI Agents to generate hundreds of different variations of every asset/creative.',
    ],
  },
  {
    title: 'Launch and let Dopple\'s AI agent choose the optimal journey',
    image: '/step04.png',
    points: [
      'Dopple tests, scores, predicts across hundreds of campaign variations to determine the optimal platform and message for each customer.',
      'With AI, Dopple automatically determines the right message, time, timing, channel, etching, and frequency—in real-time—tailored to each customer\'s behavior.',
    ],
  },
  {
    title: 'Adapt, improve, & continuously optimize via autopilot',
    image: '/step05.png',
    points: [
      'Dopple AI Agents re-personalize every interaction and prediction as new data arrives to improve model accuracy and performance.',
      'Every customer interaction is passed back to the models in real-time to improve future decisions and performance.',
    ],
  },
];

export default function HowItWorksSection() {
  return (
    <section className="bg-gray-950 text-white">
      <div className="mx-auto max-w-6xl px-6 py-16 md:px-10 lg:py-24 2xl:px-20">
        <header className="mb-16 text-center">
          <h2 className="mb-4 text-3xl font-semibold md:text-4xl">How it Works</h2>
          <p className="text-base text-gray-400 md:text-lg">
            Connect your first-party data to intelligent AI agents that deliver and optimize hyper-personalized
            <br className="hidden sm:block" />
            customer journeys across all your key channels.
          </p>
        </header>

        <div className="space-y-6">
          {steps.map((step, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-2xl border border-blue-500/30 bg-gradient-to-br from-blue-950/20 to-purple-950/20 p-8 lg:p-10"
            >
              <div className={`grid gap-8 lg:grid-cols-2 lg:gap-12 ${index % 2 === 1 ? 'lg:grid-flow-dense' : ''}`}>
                {/* Image */}
                <div className={`flex items-center ${index % 2 === 1 ? 'lg:col-start-2' : ''}`}>
                  <div className="w-full overflow-hidden rounded-xl bg-gray-900/50">
                    <div className="aspect-[4/3] w-full bg-gradient-to-br from-gray-800 to-gray-900">
                      {/* Placeholder for image */}
                      <img
                        src={step.image}
                        alt=""
                        className="h-full w-full object-cover opacity-0"
                      />
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className={`flex flex-col justify-center ${index % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : ''}`}>
                  <h3 className="mb-6 text-2xl font-semibold leading-tight lg:text-3xl">
                    {step.title}
                  </h3>
                  <ul className="space-y-4">
                    {step.points.map((point, pointIndex) => (
                      <li key={pointIndex} className="flex gap-3">
                        <div className="mt-1.5 flex-shrink-0">
                          <div className="h-1.5 w-1.5 rounded-full bg-blue-400" />
                        </div>
                        <p className="text-base leading-relaxed text-gray-300 lg:text-lg">
                          {point}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
