import { useEffect, useRef, useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Trophy, MapPin, CheckCircle2, Target, Image } from 'lucide-react';

function Reveal({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setIsVisible(true); observer.unobserve(node); } },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`reveal ${isVisible ? 'visible' : ''} ${delay ? `reveal-delay-${delay}` : ''} ${className}`}>
      {children}
    </div>
  );
}

const frameworks = [
  {
    name: 'Seychelles Vision 2033',
    timeframe: '2019-2033',
    relevance: 'Long-term national vision aimed at building a resilient, prosperous nation living in harmony with nature.',
  },
  {
    name: 'National Development Strategy (NDS)',
    timeframe: '2024-2028 (following NDS 2019-2023)',
    relevance: 'The central national development framework integrates climate resilience, environmental sustainability, food security, and natural resource management.',
  },
  {
    name: 'Strategic Land Use and Development Plan 2040 (SLUDP 2040)',
    timeframe: 'Up to 2040',
    relevance: 'The primary spatial planning framework guiding sustainable land use, protection of environmentally sensitive areas, and the country\'s spatial development.',
  },
  {
    name: 'Land Degradation Neutrality (LDN) Target Setting Programme',
    timeframe: 'Target year 2030',
    relevance: 'Establishes national Land Degradation Neutrality targets and identifies measures for land restoration, conservation, and sustainable land management.',
  },
  {
    name: 'National Biodiversity Strategy and Action Plan (NBSAP)',
    timeframe: 'Aligned with the Convention on Biological Diversity (CBD)',
    relevance: 'National framework for terrestrial and coastal biodiversity conservation, invasive species management, and ecosystem restoration.',
  },
  {
    name: 'Nationally Determined Contributions (NDCs)',
    timeframe: 'Under the Paris Agreement',
    relevance: 'Defines the country\'s climate commitments, including adaptation, ecosystem restoration, and watershed resilience.',
  },
  {
    name: 'National Action Programme for Sustainable Land Management (SLM)',
    timeframe: 'Ongoing implementation',
    relevance: 'Operational framework for addressing land degradation, soil erosion, forest fires, and sustainable watershed management.',
  },
  {
    name: 'Blue Economy Strategy / Roadmap',
    timeframe: 'Long-term',
    relevance: 'Promotes the sustainable management of terrestrial and marine resources, recognizing the interlinkages between watersheds, coastal zones, and the blue economy.',
  },
];

const achievements = [
  'The identification and characterization of the country\'s main land degradation hotspots, in collaboration with key national stakeholders.',
  'The mapping of national institutions and key stakeholders involved in land degradation monitoring, ecosystem restoration, and sustainable land management.',
  'The identification of priority intervention areas and opportunities to support the implementation of the Land Degradation Neutrality (LDN) framework in Seychelles.',
  'The establishment of geospatial databases and thematic indicators required for monitoring land degradation and supporting LDN reporting.',
  'The assessment of land degradation within identified hotspots using the Sustainable Development Goal (SDG) Indicator 15.3.1 methodology.',
  'The preparation of the national Land Degradation Neutrality (LDN) report, aligned with the strategic objectives of the UNCCD.',
  'The strengthening of technical capacities among institutions and stakeholders involved in environmental monitoring, land degradation assessment, and reporting processes.',
  'The development of tools and resources to support evidence-based decision-making and sustainable land management planning.',
];

export default function SuccessStories() {
  return (
    <div className="bg-ivory text-bark font-sans antialiased paper-texture">
      <Navbar />

      {/* ═══════ HERO ═══════ */}
      <section className="relative pt-40 pb-16 md:pt-48 md:pb-20">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
          <Reveal>
            <span className="inline-flex items-center gap-2 text-[10px] font-sans font-medium uppercase tracking-[0.25em] text-ocean border border-ocean/30 rounded-full px-4 py-2 bg-ivory/50 backdrop-blur-sm mb-8">
              <span className="w-1.5 h-1.5 bg-ocean rounded-full" />
              Success Stories
            </span>
          </Reveal>
          <Reveal delay={1}>
            <h1 className="max-w-5xl font-serif text-3xl md:text-5xl lg:text-6xl font-light text-bark leading-[1.1] tracking-tight">
              Key Actions and Measures for Achieving <span className="text-ocean italic">Land Degradation Neutrality (LDN)</span>
            </h1>
          </Reveal>
        </div>
      </section>

      {/* ═══════ INTRO ═══════ */}
      <section className="pb-24 md:pb-32">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
          <Reveal>
            <p className="text-earth font-light text-base md:text-lg leading-[1.85] max-w-4xl mb-10">
              To achieve Land Degradation Neutrality (LDN), Seychelles has adopted a range of strategies and interventions aimed at avoiding, reducing, and reversing land degradation while restoring ecosystem functions and maintaining productive land resources.
            </p>
          </Reveal>
          <Reveal>
            <p className="text-earth font-light text-base md:text-lg leading-[1.85] max-w-4xl">
              These efforts have centered on a range of strategic initiatives (table below) aimed at promoting sustainable land management, conserving biodiversity, strengthening climate resilience, and advancing the country&apos;s progress towards Land Degradation Neutrality (LDN).
            </p>
          </Reveal>
        </div>
      </section>

      {/* ═══════ STRATEGIC FRAMEWORK TABLE ═══════ */}
      <section className="py-24 md:py-32 lg:py-40 bg-cream">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
          <Reveal className="mb-16 md:mb-20">
            <span className="inline-block text-[10px] font-medium uppercase tracking-[0.3em] text-ocean mb-6">National Frameworks</span>
            <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl font-light text-bark leading-[1.15] tracking-tight max-w-4xl">
              Strategic Frameworks <br /><span className="italic text-ocean">Driving LDN in Seychelles</span>
            </h2>
          </Reveal>

          {/* Table Header - Desktop */}
          <Reveal>
            <div className="hidden md:grid md:grid-cols-[1fr_220px_1.5fr] gap-0 border border-wheat/60 rounded-t-2xl bg-bark text-ivory/90">
              <div className="px-8 py-5 text-[10px] font-medium uppercase tracking-[0.2em]">Strategic Framework</div>
              <div className="px-6 py-5 text-[10px] font-medium uppercase tracking-[0.2em] border-l border-ivory/10">Timeframe</div>
              <div className="px-8 py-5 text-[10px] font-medium uppercase tracking-[0.2em] border-l border-ivory/10">Relevance to Land and Environment</div>
            </div>

            {/* Table Rows */}
            <div className="border border-t-0 border-wheat/60 rounded-b-2xl overflow-hidden">
              {frameworks.map((fw, i) => (
                <div
                  key={i}
                  className={`${i < frameworks.length - 1 ? 'border-b border-wheat/40' : ''} ${i % 2 === 0 ? 'bg-ivory/70' : 'bg-sand/20'} transition-colors duration-300 hover:bg-ocean/[0.03]`}
                >
                  {/* Desktop Row */}
                  <div className="hidden md:grid md:grid-cols-[1fr_220px_1.5fr] gap-0 items-start">
                    <div className="px-8 py-6">
                      <p className="text-bark font-medium text-[15px] leading-[1.6]">{fw.name}</p>
                    </div>
                    <div className="px-6 py-6 border-l border-wheat/40">
                      <span className="inline-flex items-center gap-2 text-[11px] font-medium text-ocean bg-ocean/[0.07] rounded-full px-3 py-1.5">
                        <span className="w-1 h-1 bg-ocean rounded-full flex-shrink-0" />
                        {fw.timeframe}
                      </span>
                    </div>
                    <div className="px-8 py-6 border-l border-wheat/40">
                      <p className="text-earth font-light text-[15px] leading-[1.8]">{fw.relevance}</p>
                    </div>
                  </div>

                  {/* Mobile Card */}
                  <div className="md:hidden p-6">
                    <p className="text-bark font-medium text-[15px] leading-[1.6] mb-2">{fw.name}</p>
                    <span className="inline-flex items-center gap-2 text-[11px] font-medium text-ocean bg-ocean/[0.07] rounded-full px-3 py-1.5 mb-3">
                      <span className="w-1 h-1 bg-ocean rounded-full flex-shrink-0" />
                      {fw.timeframe}
                    </span>
                    <p className="text-earth font-light text-[14px] leading-[1.8]">{fw.relevance}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ═══════ ACHIEVEMENTS ═══════ */}
      <section className="py-24 md:py-32 lg:py-40">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
          <Reveal className="mb-16 md:mb-20">
            <span className="inline-block text-[10px] font-medium uppercase tracking-[0.3em] text-ocean mb-6">Results & Impacts</span>
            <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl font-light text-bark leading-[1.15] tracking-tight max-w-4xl">
              Achievements and <br /><span className="italic text-ocean">Success Stories</span>
            </h2>
          </Reveal>

          <Reveal className="mb-8">
            <h3 className="font-serif text-xl md:text-2xl font-medium text-bark mb-8">
              Results and Impacts of the Umbrella Project in Seychelles
            </h3>
          </Reveal>

          <Reveal className="mb-8">
            <p className="text-earth font-light text-base md:text-lg leading-[1.85] max-w-4xl mb-10">
              The implementation of the Umbrella Project in Seychelles has primarily focused on strengthening the national system for monitoring and reporting on Land Degradation Neutrality (LDN) in line with the requirements and reporting framework of the United Nations Convention to Combat Desertification (UNCCD).
            </p>
          </Reveal>

          <Reveal className="mb-10">
            <p className="text-earth font-light text-base md:text-lg leading-[1.85] max-w-4xl">
              This effort has been supported by a series of successfully implemented actions, including:
            </p>
          </Reveal>

          {/* Achievements List */}
          <div className="space-y-0 border border-wheat/50 rounded-2xl overflow-hidden bg-cream/30 mb-14">
            {achievements.map((item, i) => (
              <Reveal key={i} delay={Math.min(i + 1, 5)}>
                <div className={`flex items-start gap-4 p-7 md:px-10 md:py-7 ${i < achievements.length - 1 ? 'border-b border-wheat/40' : ''}`}>
                  <div className="w-8 h-8 rounded-full bg-ocean/[0.07] border border-ocean/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <CheckCircle2 size={16} className="text-ocean" strokeWidth={1.5} />
                  </div>
                  <p className="text-earth font-light text-[15px] leading-[1.8]">{item}</p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Closing paragraph */}
          <Reveal className="mb-14">
            <p className="text-earth font-light text-base md:text-lg leading-[1.85] max-w-4xl">
              These achievements have contributed to improving knowledge on land degradation dynamics, strengthening institutional coordination, enhancing environmental monitoring capacities, and supporting Seychelles in its efforts to achieve Land Degradation Neutrality (LDN).
            </p>
          </Reveal>

          {/* Image */}
          <Reveal>
            <img
              src="/images/success/image-1.png"
              alt="Success Stories"
              className="max-w-full max-h-[400px] rounded-2xl mx-auto block"
            />
          </Reveal>
        </div>
      </section>

      <Footer />
    </div>
  );
}