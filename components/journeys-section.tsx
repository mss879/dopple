'use client';

import { useState } from 'react';

const tabsData = [
  { key: 'without-auxia', label: 'Without Dopple' },
  { key: 'with-auxia', label: 'With Dopple' },
];

const contentByTab = {
  'without-auxia': {
    image: '/diagram01-2x.avif',
    heading: 'Rigid, rules-based journeys cripple team agility and limit impact',
    icon: (
      <svg width="24" height="25" viewBox="0 0 24 25" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M6 18.948L18 6.948" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M18 18.948L6 6.948" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    iconColor: 'text-red-900',
    points: [
      {
        title: '1P data is untapped & underutilized',
        copy: 'Most first-party data sits idle & untapped. It often requires significant data science & engineering resources to activate it effectively.',
      },
      {
        title: 'Highly manual, time-consuming',
        copy: 'Today, building deterministic journeys & A/B tests traps marketing teams in rigid tools, endless rules, and constant hands-on upkeep.',
      },
      {
        title: 'Difficult to coordinate & prioritize',
        copy: 'Delivering the right experience to every individual customer is overwhelming and nearly impossible to scale.',
      },
    ],
  },
  'with-auxia': {
    image: '/diagram02-2x.avif',
    heading: 'Accelerate and enhance performance with dynamic 1:1 customer journeys',
    icon: (
      <svg width="25" height="24" viewBox="0 0 25 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M3.33337 12L9.33337 18L21.3334 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    iconColor: 'text-blue-500',
    points: [
      {
        title: 'Leverage all 1P data, in real-time',
        copy: 'Tap into every available signal—across platforms and teams—to inform smarter, more context-aware decisions at every touchpoint.',
      },
      {
        title: 'Intelligent journeys, effortlessly',
        copy: 'Test hundreds of hypotheses in parallel and intelligently serve the highest-performing touchpoint for every customer—automatically.',
      },
      {
        title: 'Continuously adapt and improve',
        copy: "Dopple's AI agents personalize the right interaction for each customer, continuously adapting to their behavior and preferences.",
      },
    ],
  },
};

export default function JourneysSection() {
  const [activeTab, setActiveTab] = useState<'without-auxia' | 'with-auxia'>('with-auxia');
  const content = contentByTab[activeTab];

  return (
    <section className="bg-white text-gray-900">
      <div className="mx-auto max-w-6xl px-6 py-10 md:px-10 lg:py-20 2xl:px-20">
        <header className="mx-auto mb-10 max-w-5xl text-center">
          <h2 className="mb-6 text-3xl font-semibold text-gray-900 md:text-4xl">
            Today’s customer journeys are manual, ineffective, and cumbersome.
          </h2>
          <p className="text-base text-gray-800 md:text-lg">
            Leverage AI Agents to test hundreds of hypotheses simultaneously and intelligently adapt to real-time preferences and behavior to ensure every interaction is tailored and impactful
          </p>
          <div className="mt-6 flex justify-center">
            <a
              href="/en/platform"
              className="group relative flex items-center justify-center gap-2 rounded-lg bg-gray-900 px-6 py-3 text-white transition-transform duration-150 hover:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-900"
            >
              Learn More
            </a>
          </div>
        </header>

        <div className="mb-8 flex justify-center">
          <div className="flex flex-wrap gap-0 rounded-full border border-gray-200 bg-white p-1">
            {tabsData.map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveTab(tab.key as 'without-auxia' | 'with-auxia')}
                className={`relative h-[53px] w-[151px] rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.07em] transition-all ${
                  activeTab === tab.key ? 'text-white' : 'text-gray-500'
                }`}
                aria-selected={activeTab === tab.key}
                role="tab"
              >
                {activeTab === tab.key && (
                  <span className="absolute inset-0 z-0 rounded-full bg-gray-900 shadow-sm" />
                )}
                <div className="relative z-10 whitespace-nowrap transition-colors">{tab.label}</div>
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-hidden border border-gray-300 text-gray-800">
          <div className="border-b border-gray-300">
            <div className="w-full">
              <img
                src={content.image}
                srcSet={`${content.image} 1x`}
                alt=""
                loading="lazy"
                width={1278}
                height={530}
                className="block w-full"
              />
            </div>
          </div>

          <h3 className="px-6 py-10 text-center text-2xl font-semibold text-gray-900">
            {content.heading}
          </h3>

          <div className="border-t border-gray-300 sm:grid sm:grid-cols-2 lg:grid-cols-3">
            {content.points.map((point, index) => (
              <div
                key={point.title}
                className={`p-10 ${
                  index === 0
                    ? ''
                    : index === 1
                      ? 'border-t sm:border-l sm:border-t-0'
                      : 'border-t sm:col-span-2 sm:border-t lg:col-span-1 lg:border-l lg:border-t-0'
                }`}
              >
                <span className={`mb-4 inline-flex h-10 w-10 items-center justify-center rounded-[10px] bg-blue-50 p-2 shadow-sm ${content.iconColor}`}>
                  {content.icon}
                </span>
                <h4 className="mb-4 text-xl font-semibold text-gray-900">{point.title}</h4>
                <p className="text-gray-700">{point.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
