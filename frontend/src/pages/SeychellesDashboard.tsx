import { useEffect, useRef, useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { TreePine, Users, CloudSun, Globe2, Handshake, TrendingUp, Droplets, Shield, Leaf, BarChart3 } from 'lucide-react';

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

const strategicObjectives = [
  {
    code: 'SO 1',
    label: 'Ecosystems',
    color: 'ocean',
    icon: TreePine,
    desc: 'Improve the condition of affected ecosystems, combat desertification/land degradation, promote sustainable land management, and contribute to Land Degradation Neutrality (LDN)',
    indicators: [
      'SO 1-1 – Trends in land cover (or land use/land cover);',
      'SO 1-2 – Trends in land productivity or land functioning;',
      'SO 1-3 – Trends in above- and below-ground carbon stocks;',
      'SO 1-4 – Proportion of degraded land over total land area (SDG Indicator 15.3.1).',
    ],
  },
  {
    code: 'SO 2',
    label: 'People',
    color: 'reef',
    icon: Users,
    desc: 'Improve the living conditions of affected populations',
    indicators: [
      'SO 2-1 – Trends in the proportion of the population living below the relative poverty line or experiencing income inequality in affected areas;',
      'SO 2-2 – Trends in access to safe drinking water in affected areas;',
      'SO 2-3 – Trends in the proportion of the population exposed to land degradation, disaggregated by sex.',
    ],
  },
  {
    code: 'SO 3',
    label: 'Drought',
    color: 'sage',
    icon: CloudSun,
    desc: 'Mitigate, adapt to, and manage the effects of drought to enhance resilience',
    indicators: [
      'SO 3-1 – Trends in the proportion of land affected by drought relative to the total land area;',
      'SO 3-2 – Trends in the proportion of the population exposed to drought;',
      'SO 3-3 – Trends in the degree of vulnerability to drought.',
    ],
  },
  {
    code: 'SO 4',
    label: 'Global Environmental Benefits',
    color: 'ocean',
    icon: Globe2,
    desc: 'Generate global environmental benefits through the implementation of the Convention',
    indicators: [
      'SO 4-1 – Trends in above- and below-ground carbon stocks;',
      'SO 4-2 – Trends in the abundance and distribution of selected species;',
      'SO 4-3 – Trends in the coverage of protected areas within Key Biodiversity Areas (KBAs).',
    ],
  },
  {
    code: 'SO 5',
    label: 'Resources & Partnerships',
    color: 'reef',
    icon: Handshake,
    desc: 'Mobilize substantial and additional financial and non-financial resources to support the implementation of the Convention by building effective partnerships at the global and national levels.',
    indicators: [
      'SO 5-1 – Bilateral and multilateral public resources;',
      'SO 5-2 – Domestic public resources;',
      'SO 5-3 – International and domestic private resources;',
      'SO 5-4 – Technology transfer;',
      'SO 5-5 – Future support for activities related to the implementation of the Convention.',
    ],
  },
];

export default function SeychellesDashboard() {
  return (
    <div className="bg-ivory text-bark font-sans antialiased paper-texture">
      <Navbar />

      {/* ═══════ HERO ═══════ */}
      <section className="relative pt-40 pb-16 md:pt-48 md:pb-20">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
          <Reveal>
            <span className="inline-flex items-center gap-2 text-[10px] font-sans font-medium uppercase tracking-[0.25em] text-ocean border border-ocean/30 rounded-full px-4 py-2 bg-ivory/50 backdrop-blur-sm mb-8">
              <span className="w-1.5 h-1.5 bg-ocean rounded-full" />
              Dashboard
            </span>
          </Reveal>
          <Reveal delay={1}>
            <h1 className="max-w-5xl font-serif text-3xl md:text-5xl lg:text-6xl font-light text-bark leading-[1.1] tracking-tight">
              LDN Dashboard in Seychelles <span className="text-ocean italic">| Land Degradation and SDG Indicator 15.3.1</span>
            </h1>
          </Reveal>
        </div>
      </section>

      {/* ═══════ INTRO ═══════ */}
      <section className="pb-24 md:pb-32">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
          <Reveal>
            <p className="text-earth font-light text-base md:text-lg leading-[1.85] max-w-4xl mb-10">
              Analyze SDG Indicator 15.3.1, explore trends, and assess progress towards achieving Land Degradation Neutrality (LDN) in Seychelles.
            </p>
          </Reveal>
          <Reveal>
            <p className="text-earth font-light text-base md:text-lg leading-[1.85] max-w-4xl mb-10">
              The Dashboard provides interactive data visualization tools for monitoring land degradation across the Seychelles. It enables users to explore, analyze, and interpret key indicators related to Land Degradation Neutrality (LDN) and SDG Indicator 15.3.1.
            </p>
          </Reveal>
          <Reveal>
            <p className="text-earth font-light text-base md:text-lg leading-[1.85] max-w-4xl mb-10">
              It also offers access to thematic resources aligned with the five Strategic Objectives (SOs) of the United Nations Convention to Combat Desertification (UNCCD), providing a structured and relevant framework for understanding land degradation dynamics and supporting policy development.
            </p>
          </Reveal>
          <Reveal>
            <p className="text-earth font-light text-base md:text-lg leading-[1.85] max-w-4xl">
              Through dynamic charts, comparison tools, and interactive visualizations, the Dashboard supports evidence-based analysis and facilitates informed decision-making at the local, regional, and national levels.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ═══════ STRATEGIC OBJECTIVES ═══════ */}
      <section className="py-24 md:py-32 lg:py-40 bg-cream">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
          <Reveal className="mb-16 md:mb-20">
            <span className="inline-block text-[10px] font-medium uppercase tracking-[0.3em] text-ocean mb-6">UNCCD Framework</span>
            <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl font-light text-bark leading-[1.15] tracking-tight max-w-4xl">
              Key Indicators Related to the <br /><span className="italic text-ocean">Five UNCCD Strategic Objectives</span>
            </h2>
          </Reveal>

          <Reveal className="mb-14">
            <p className="text-earth font-light text-base md:text-lg leading-[1.85] max-w-4xl">
              The Dashboard integrates a set of key indicators organized according to the UNCCD's Strategic Objectives (SOs). These indicators are used to monitor land degradation and support Land Degradation Neutrality (LDN) reporting:
            </p>
          </Reveal>

          <div className="space-y-8">
            {strategicObjectives.map((so, soIndex) => {
              const Icon = so.icon;
              return (
                <Reveal key={so.code} delay={Math.min(soIndex + 1, 4)}>
                  <div className="border border-wheat/50 rounded-2xl overflow-hidden bg-ivory/60">
                    {/* Header */}
                    <div className="p-8 md:px-10 md:py-8 flex items-start gap-5 pb-6 border-b border-wheat/50">
                      <div className="w-12 h-12 rounded-2xl bg-ocean/[0.07] border border-ocean/10 flex items-center justify-center flex-shrink-0">
                        <Icon size={24} className="text-ocean" strokeWidth={1.5} />
                      </div>
                      <div>
                        <div className="flex items-center gap-3 mb-1">
                          <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-ocean bg-ocean/[0.07] rounded-full px-3 py-1">{so.code}</span>
                          <span className="text-xs text-earth/60 uppercase tracking-wide">{so.label}</span>
                        </div>
                        <p className="text-earth font-light text-[15px] leading-[1.8]">{so.desc}</p>
                      </div>
                    </div>

                    {/* Indicators */}
                    <div className="p-8 md:px-10 md:py-8 pt-4 md:pt-6">
                      <ul className="space-y-3">
                        {so.indicators.map((ind, i) => (
                          <li key={i} className="flex items-start gap-3 text-earth font-light text-[15px] leading-[1.8]">
                            <span className="w-1.5 h-1.5 rounded-full bg-ocean/40 mt-2.5 flex-shrink-0" />
                            {ind}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>

          {/* Closing */}
          <Reveal className="mt-16">
            <div className="relative bg-bark rounded-3xl p-8 md:p-14 lg:p-16 overflow-hidden">
              <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-ocean/10 blur-3xl" />
              <div className="relative">
                <p className="text-ivory/70 font-light text-base md:text-lg leading-[1.85] max-w-3xl">
                  These Strategic Objectives directly contribute to Sustainable Development Goal (SDG) Target 15.3, with a particular emphasis on achieving Land Degradation Neutrality (LDN), strengthening drought resilience, and mobilizing financial and technical resources to support sustainable land management and ecosystem restoration.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <Footer />
    </div>
  );
}