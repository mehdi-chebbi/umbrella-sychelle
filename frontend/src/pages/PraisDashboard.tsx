import { useEffect, useRef, useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { TreePine, Users, CloudSun, Globe2, Handshake, BarChart3, ImagePlus } from 'lucide-react';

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
    icon: TreePine,
    desc: 'To improve the condition of affected ecosystems, combat desertification/land degradation, promote sustainable land management, and contribute to land degradation neutrality.',
    subIndicators: [
      { code: 'SO 1-1', text: 'Trends in land cover', placeholder: true },
      { code: 'SO 1-2', text: 'Trends in land productivity or functioning of the land', placeholder: true },
      { code: 'SO 1-3', text: 'Trends in carbon stocks above and below ground', placeholder: true },
      { code: 'SO 1-4', text: 'Proportion of land that is degraded over total land area (Sustainable Development Goal indicator 15.3.1)', placeholder: true },
    ],
  },
  {
    code: 'SO 2',
    label: 'People',
    icon: Users,
    desc: 'To improve the living conditions of affected populations',
    subIndicators: [],
    placeholder: true,
  },
  {
    code: 'SO 3',
    label: 'Drought',
    icon: CloudSun,
    desc: 'To mitigate, adapt to, and manage the effects of drought to enhance the resilience of vulnerable populations and ecosystems.',
    subIndicators: [],
    placeholder: true,
  },
  {
    code: 'SO 4',
    label: 'Global Environmental Benefits',
    icon: Globe2,
    desc: 'To generate global environmental benefits through effective implementation of the UNCCD.',
    subIndicators: [],
  },
  {
    code: 'SO 5',
    label: 'Resources & Partnerships',
    icon: Handshake,
    desc: 'To mobilize substantial and additional financial and non-financial resources to support the implementation of the Convention by building effective partnerships at global and national levels.',
    subIndicators: [],
  },
];

export default function PraisDashboard() {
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
              PRAIS Dashboard <span className="text-ocean italic">for Seychelles</span>
            </h1>
          </Reveal>
        </div>
      </section>

      {/* ═══════ INTRO ═══════ */}
      <section className="pb-24 md:pb-32">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
          <Reveal>
            <p className="text-earth font-light text-base md:text-lg leading-[1.85] max-w-4xl mb-10">
              The Umbrella Project supports Parties in strengthening their national institutions and technical capacities to ensure the effective and timely preparation and submission of national reports to the United Nations Convention to Combat Desertification (UNCCD). To this end, the project provides technical support to UNCCD national focal points by equipping them with the tools necessary for data collection and the submission of national reports through the Performance Review and Assessment of Implementation System (PRAIS) reporting platform.
            </p>
          </Reveal>
          <Reveal>
            <p className="text-earth font-light text-base md:text-lg leading-[1.85] max-w-4xl">
              Presented below are some key highlights related to Strategic Objectives (SO) 1 to 5, submitted by Seychelles to the United Nations Convention to Combat Desertification (UNCCD) through the PRAIS4 platform.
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
              Strategic Objectives <br /><span className="italic text-ocean">PRAIS4 Highlights</span>
            </h2>
          </Reveal>

          <div className="space-y-8">
            {strategicObjectives.map((so, soIndex) => {
              const Icon = so.icon;
              return (
                <Reveal key={so.code} delay={Math.min(soIndex + 1, 5)}>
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

                    {/* Sub-indicators or placeholder */}
                    <div className="p-8 md:px-10 md:py-8 pt-4 md:pt-6">
                      {so.subIndicators.length > 0 ? (
                        <ul className="space-y-5">
                          {so.subIndicators.map((sub, i) => (
                            <li key={i}>
                              <div className="flex items-start gap-3 mb-3">
                                <span className="w-1.5 h-1.5 rounded-full bg-ocean/40 mt-2.5 flex-shrink-0" />
                                <div>
                                  <span className="text-bark font-medium text-[15px]">{sub.code}</span>
                                  <span className="text-earth font-light text-[15px]"> — {sub.text}</span>
                                </div>
                              </div>
                              {sub.placeholder && (
                                <div className="ml-5 mt-2 flex items-center gap-2 text-earth/40 text-sm font-light italic">
                                  <ImagePlus size={14} strokeWidth={1.5} />
                                  <span>(Ajouter stat et graphique)</span>
                                </div>
                              )}
                            </li>
                          ))}
                        </ul>
                      ) : so.placeholder ? (
                        <div className="flex items-center gap-2 text-earth/40 text-sm font-light italic">
                          <ImagePlus size={14} strokeWidth={1.5} />
                          <span>(Ajouter stat et graphique)</span>
                        </div>
                      ) : null}
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}