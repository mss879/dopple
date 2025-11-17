const articles = [
  {
    title: 'Integrating AI Agents Across 5 Key Marketing Functions',
    description:
      'AI agents are reshaping marketing by powering faster, smarter, and more personalized campaigns across every stage—from creativity to analysis.',
    image:
      'https://www.datocms-assets.com/163822/1755891062-ai-agents-across-marketing-functions.png?w=360&fm=auto',
    category: 'Trends',
    author: 'Sandeep Menon',
    authorImage: 'https://www.datocms-assets.com/163822/1752119009-sandeep-menon.png?w=48&fm=auto',
    date: 'Aug 21, 2025',
    href: '#',
  },
  {
    title: 'AI Agents in Marketing Workflows: From Co-Pilots to Autonomous Campaigns',
    description:
      'From glorified personalized help to autonomous workflows: the five stages of marketing AI maturity.',
    image:
      'https://www.datocms-assets.com/163822/1755883717-ai-agents-in-marketing-workflows.png?w=360&fm=auto',
    category: 'Trends',
    author: 'Sandeep Menon',
    authorImage: 'https://www.datocms-assets.com/163822/1752119009-sandeep-menon.png?w=48&fm=auto',
    date: 'Aug 20, 2025',
    href: '#',
  },
  {
    title: 'The Great Marketing Stack Consolidation: Why Point Solutions Are Dead',
    description:
      'AI isn\'t just enhancing the marketing stack, it\'s obliterating it. Industry leaders are replacing bloated, siloed point solutions with a single intelligent layer that renders legacy marketing stacks obsolete.',
    image:
      'https://www.datocms-assets.com/163822/1754356732-marketing-stack-consolidation.png?w=640&fm=auto',
    category: 'Trends',
    author: 'Sandeep Menon',
    authorImage: 'https://www.datocms-assets.com/163822/1752119009-sandeep-menon.png?w=48&fm=auto',
    date: 'Aug 4, 2025',
    href: '#',
  },
];

export default function BlogSection() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-6 py-10 md:px-10 lg:py-20 2xl:px-20">
        <header className="mb-10 lg:mb-14 lg:flex lg:flex-row lg:items-end">
          <div className="mb-6 lg:mb-0 lg:w-full">
            <h2 className="mb-6 text-3xl font-semibold text-gray-900 md:text-4xl">
              The Future of 1:1 Marketing Is Agentic
            </h2>
            <p className="text-base text-gray-800 md:text-lg">
              How Dopple is helping marketers move beyond rules-based journeys to deliver real-time, 1:1 customer experiences
            </p>
          </div>
          <div>
            <a
              href="#"
              className="mt-0 flex h-auto items-center gap-2 rounded-lg bg-gray-900 px-4 py-3.5 font-medium text-white shadow-lg transition-transform hover:scale-[0.98]"
            >
              See All Articles
            </a>
          </div>
        </header>

        <div className="grid gap-10 md:grid md:grid-cols-2 md:gap-x-5 lg:gap-10 xl:grid-cols-3">
          {articles.map((article, index) => (
            <div key={index}>
              <article className="flex flex-col">
                <a href={article.href} className="group h-full text-gray-900 transition-colors hover:text-blue-600">
                  <div className="relative mb-6 w-full overflow-hidden rounded-2xl pt-[56.25%]">
                    <img
                      alt=""
                      loading="lazy"
                      width="400"
                      height="225"
                      decoding="async"
                      className="absolute left-0 top-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      src={article.image}
                    />
                  </div>
                  <p className="mb-4 flex w-full items-center justify-between">
                    <span className="inline-block rounded-sm border border-blue-600 p-[7px_9px] text-xs font-medium uppercase tracking-wider text-blue-600">
                      {article.category}
                    </span>
                    <svg
                      width="24"
                      height="25"
                      viewBox="0 0 24 25"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      className="transition-transform group-hover:translate-x-1 group-hover:translate-y-[-4px]"
                    >
                      <g clipPath="url(#clip0_994_6679)">
                        <path
                          d="M19.51 16.3453L19.7782 4.81216L8.24503 5.08037M19.51 5.08037L4.22184 20.3685"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </g>
                      <defs>
                        <clipPath id="clip0_994_6679">
                          <rect width="24" height="24" fill="white" transform="translate(0 0.923828)" />
                        </clipPath>
                      </defs>
                    </svg>
                  </p>
                  <div className="pr-8">
                    <h3 className="mb-4 line-clamp-2 text-xl font-semibold">{article.title}</h3>
                    <p className="mb-4 flex w-full items-center gap-4 text-gray-800 sm:gap-6">
                      <strong className="flex items-center font-normal">
                        <i className="mr-2 flex h-12 w-12 overflow-hidden rounded-full border border-gray-300">
                          <img
                            alt=""
                            loading="lazy"
                            width="46"
                            height="46"
                            decoding="async"
                            src={article.authorImage}
                          />
                        </i>
                        <strong className="text-sm">{article.author}</strong>
                      </strong>
                      <span className="inline-block h-6 w-[2px] bg-gray-300"></span>
                      <em className="not-italic text-sm">{article.date}</em>
                    </p>
                    <p className="line-clamp-3 text-gray-800">{article.description}</p>
                  </div>
                </a>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
