import { useEffect, useRef, useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Map, Database, Layers, BarChart3, MousePointerClick, Calendar, Eye, GitCompare, ChartBar, Download, Globe2 } from 'lucide-react';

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

export default function Apercu() {
  return (
    <div className="bg-ivory text-bark font-sans antialiased paper-texture">
      <Navbar />

      {/* ═══════ HERO ═══════ */}
      <section className="relative pt-40 pb-16 md:pt-48 md:pb-20">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
          <Reveal>
            <span className="inline-flex items-center gap-2 text-[10px] font-sans font-medium uppercase tracking-[0.25em] text-ocean border border-ocean/30 rounded-full px-4 py-2 bg-ivory/50 backdrop-blur-sm mb-8">
              <span className="w-1.5 h-1.5 bg-ocean rounded-full" />
              Geoportal
            </span>
          </Reveal>
          <Reveal delay={1}>
            <h1 className="max-w-4xl font-serif text-4xl md:text-6xl lg:text-7xl font-light text-bark leading-[1.1] tracking-tight">
              Explore Maps. <span className="text-ocean italic">Visualize Data.</span> Discover Insights.
            </h1>
          </Reveal>
        </div>
      </section>

      {/* ═══════ INTRO ═══════ */}
      <section className="pb-24 md:pb-32">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
          <Reveal>
            <p className="text-earth font-light text-base md:text-lg leading-[1.85] max-w-4xl mb-10">
              The Geoportal provides access to interactive maps related to land degradation in the Seychelles. Through an intuitive interface, it offers access to geospatial datasets, spatial indicators, and statistical resources aligned with the strategic objectives of the United Nations Convention to Combat Desertification (UNCCD).
            </p>
          </Reveal>
          <Reveal>
            <p className="text-earth font-light text-base md:text-lg leading-[1.85] max-w-4xl">
              As a geospatial component of the platform, the Geoportal contributes to a better understanding of land degradation dynamics while supporting analysis, planning, and informed decision-making.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ═══════ KEY FEATURES ═══════ */}
      <section className="py-24 md:py-32 lg:py-40 bg-cream">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
          <Reveal className="mb-16 md:mb-20">
            <span className="inline-block text-[10px] font-medium uppercase tracking-[0.3em] text-ocean mb-6">Capabilities</span>
            <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl font-light text-bark leading-[1.15] tracking-tight max-w-4xl">
              Key Features and Capabilities <br /><span className="italic text-ocean">of the Geoportal</span>
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            {[
              {
                icon: Map,
                title: 'Interactive Land Degradation Maps',
                desc: 'Highlighting SDG Indicator 15.3.1',
              },
              {
                icon: Database,
                title: 'Downloadable Geospatial Datasets',
                desc: 'At national and regional levels in GIS-compatible formats',
              },
              {
                icon: Layers,
                title: 'Environmental Data Resources',
                desc: 'Vegetation, land, and climate data resources and indicators designed to support ecosystem monitoring and improve understanding of environmental dynamics',
              },
              {
                icon: BarChart3,
                title: 'Spatial and Temporal Analysis Tools',
                desc: 'Query and analysis tools operating at multiple scales, from local to national levels',
              },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <Reveal key={i} delay={i + 1} className="group">
                  <div className="p-8 md:p-10 rounded-2xl border border-wheat/50 bg-ivory/40 hover:bg-ivory hover:border-sage/30 transition-all duration-500 h-full">
                    <div className="w-12 h-12 rounded-2xl bg-ocean/[0.07] border border-ocean/10 flex items-center justify-center mb-6 group-hover:bg-ocean/10 group-hover:border-ocean/20 transition-all duration-500">
                      <Icon size={22} className="text-ocean" strokeWidth={1.5} />
                    </div>
                    <h4 className="font-serif text-xl font-medium text-bark mb-3">{item.title}</h4>
                    <p className="text-earth font-light text-[15px] leading-[1.7]">{item.desc}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════ WHAT YOU CAN DO ═══════ */}
      <section className="py-24 md:py-32 lg:py-40">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
          <Reveal className="mb-16 md:mb-20">
            <span className="inline-block text-[10px] font-medium uppercase tracking-[0.3em] text-ocean mb-6">Get Started</span>
            <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl font-light text-bark leading-[1.15] tracking-tight max-w-4xl">
              What You Can Do <br /><span className="italic text-ocean">with the Geoportal</span>
            </h2>
          </Reveal>

          <Reveal className="mb-14">
            <p className="text-earth font-light text-base md:text-lg leading-[1.85] max-w-4xl">
              Get started in just a few steps:
            </p>
          </Reveal>

          <div className="space-y-0 border border-wheat/50 rounded-2xl overflow-hidden bg-cream/30 mb-14">
            {[
              { icon: MousePointerClick, text: 'Select an indicator or dataset;' },
              { icon: Globe2, text: 'Choose an area of interest (regions, governorates, districts, etc.);' },
              { icon: Calendar, text: 'Adjust the time period;' },
              { icon: Eye, text: 'Visualize results on the interactive map;' },
              { icon: GitCompare, text: 'Compare thematic layers;' },
              { icon: ChartBar, text: 'Generate statistics;' },
              { icon: Download, text: 'Download data or integrate it into your own analysis.' },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <Reveal key={i} delay={Math.min(i + 1, 5)}>
                  <div className={`flex items-center gap-5 p-7 md:px-10 md:py-8 ${i < 6 ? 'border-b border-wheat/50' : ''}`}>
                    <div className="w-10 h-10 rounded-full bg-ocean/10 flex items-center justify-center flex-shrink-0">
                      <span className="font-serif text-sm text-ocean font-semibold">{i + 1}</span>
                    </div>
                    <Icon size={18} className="text-ocean/40 flex-shrink-0" strokeWidth={1.5} />
                    <p className="text-earth font-light text-[15px] leading-[1.8]">{item.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <Reveal className="mb-14">
            <p className="text-earth font-light text-base md:text-lg leading-[1.85] max-w-4xl">
              By combining interactive mapping, geospatial analysis, and environmental data exploration, the Geoportal enables users to monitor land degradation trends, assess environmental conditions, and support evidence-based decision-making for sustainable land management and Land Degradation Neutrality (LDN).
            </p>
          </Reveal>

          {/* Geoportal Screenshot */}
          <Reveal>
            <img
              src="/images/geoportal/geoportal.png"
              alt="Geoportal"
              className="max-w-full max-h-[400px] rounded-2xl mx-auto block"
            />
          </Reveal>
        </div>
      </section>

      <Footer />
    </div>
  );
}