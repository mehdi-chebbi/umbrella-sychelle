import { useEffect, useRef, useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Leaf, Target, TreePine, Shield, Flame, Building2, Droplets, Sprout, AlertTriangle, MapPin, CheckCircle2, FileCheck, Handshake, Compass, TreeDeciduous, Bug, Wheat, Globe2 } from 'lucide-react';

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

export default function LdnSeychelles() {
  return (
    <div className="bg-ivory text-bark font-sans antialiased paper-texture">
      <Navbar />

      {/* ═══════ HERO ═══════ */}
      <section className="relative pt-40 pb-16 md:pt-48 md:pb-20">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
          <Reveal>
            <span className="inline-flex items-center gap-2 text-[10px] font-sans font-medium uppercase tracking-[0.25em] text-ocean border border-ocean/30 rounded-full px-4 py-2 bg-ivory/50 backdrop-blur-sm mb-8">
              <span className="w-1.5 h-1.5 bg-ocean rounded-full" />
              LDN in Seychelles
            </span>
          </Reveal>
          <Reveal delay={1}>
            <h1 className="max-w-4xl font-serif text-4xl md:text-6xl lg:text-7xl font-light text-bark leading-[1.1] tracking-tight">
              What is Land Degradation <br /><span className="text-ocean italic">Neutrality (LDN)?</span>
            </h1>
          </Reveal>
        </div>
      </section>

      {/* ═══════ WHAT IS LDN ═══════ */}
      <section className="pb-24 md:pb-32">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
          <Reveal>
            <p className="text-earth font-light text-base md:text-lg leading-[1.85] max-w-4xl">
              Land Degradation Neutrality (LDN) is a global objective established under the framework of the UNCCD. It aims to maintain or enhance the quantity and quality of land resources necessary to support ecosystem functions and services, while ensuring the well-being of present and future generations.
            </p>
          </Reveal>

          {/* Hero Image */}
          <Reveal className="mt-12">
            <img
              src="/images/ldn/hero.png"
              alt="Land Degradation Neutrality"
              className="max-w-full max-h-[400px] rounded-2xl mx-auto block"
            />
          </Reveal>
        </div>
      </section>

      {/* ═══════ KEY FRAMEWORKS ═══════ */}
      <section className="py-24 md:py-32 lg:py-40 bg-cream">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
          <Reveal className="mb-16 md:mb-20">
            <span className="inline-block text-[10px] font-medium uppercase tracking-[0.3em] text-ocean mb-6">Frameworks</span>
            <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl font-light text-bark leading-[1.15] tracking-tight max-w-4xl">
              Key Frameworks Supporting <br /><span className="italic text-ocean">Land Degradation Neutrality</span>
            </h2>
          </Reveal>

          <Reveal className="mb-12">
            <p className="text-earth font-light text-base md:text-lg leading-[1.85] max-w-4xl">
              For addressing land degradation hotspots on Mahé, Praslin, and La Digue, the most relevant frameworks are:
            </p>
          </Reveal>

          <div className="space-y-0 border border-wheat/50 rounded-2xl overflow-hidden bg-ivory/60">
            {[
              {
                num: '1',
                icon: Target,
                title: 'Strategic Land Use and Development Plan 2040 (SLUDP 2040)',
                desc: 'Guides land-use planning and controls urban expansion.',
              },
              {
                num: '2',
                icon: Leaf,
                title: 'LDN Target Setting Programme',
                desc: 'Provides the national framework for preventing, reducing, and reversing land degradation.',
              },
              {
                num: '3',
                icon: TreePine,
                title: 'National Action Programme for Sustainable Land Management (SLM)',
                desc: 'Supports sustainable watershed management, forest fire prevention, and invasive species control.',
              },
              {
                num: '4',
                icon: Shield,
                title: 'National Biodiversity Strategy and Action Plan (NBSAP)',
                desc: 'Promotes ecosystem conservation and restoration.',
              },
              {
                num: '5',
                icon: Flame,
                title: 'Forest Fire Management and Contingency Frameworks',
                desc: 'Particularly important in Praslin, where recurrent wildfires are a major driver of land degradation.',
              },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.num} delay={Math.min(i + 1, 5)}>
                  <div className={`flex items-start gap-6 p-8 md:px-10 md:py-9 ${i < 4 ? 'border-b border-wheat/50' : ''}`}>
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-ocean/10 flex items-center justify-center">
                      <Icon size={22} className="text-ocean" strokeWidth={1.5} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start gap-4">
                        <span className="font-serif text-2xl font-light text-ocean/30 flex-shrink-0 leading-none mt-0.5">{item.num}</span>
                        <div>
                          <h4 className="font-serif text-lg text-bark mb-1.5">{item.title}</h4>
                          <p className="text-earth font-light text-[15px] leading-[1.8]">{item.desc}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>

          {/* Closing */}
          <Reveal className="mt-12">
            <div className="relative bg-bark rounded-3xl p-8 md:p-14 lg:p-16 overflow-hidden">
              <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-ocean/10 blur-3xl" />
              <div className="relative">
                <p className="text-ivory/70 font-light text-base md:text-lg leading-[1.85] max-w-3xl">
                  These frameworks collectively support Seychelles' efforts to achieve Land Degradation Neutrality by 2030 while strengthening biodiversity conservation, climate resilience, and sustainable land management.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ═══════ LDN TARGETS OVERVIEW ═══════ */}
      <section className="py-24 md:py-32 lg:py-40">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
          <Reveal className="mb-16 md:mb-20">
            <span className="inline-block text-[10px] font-medium uppercase tracking-[0.3em] text-ocean mb-6">Targets</span>
            <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl font-light text-bark leading-[1.15] tracking-tight max-w-4xl">
              Overview of LDN Targets <br /><span className="italic text-ocean">in Seychelles</span>
            </h2>
          </Reveal>

          <Reveal className="mb-12">
            <p className="text-earth font-light text-base md:text-lg leading-[1.85] max-w-4xl">
              Seychelles participated in the UNCCD Land Degradation Neutrality (LDN) Target Setting Programme and completed a national LDN target-setting process in 2018. The work was led by the Government of Seychelles with support from the UNCCD Global Mechanism.
            </p>
          </Reveal>

          <Reveal className="mb-10">
            <p className="text-earth font-light text-base md:text-lg leading-[1.85] max-w-4xl">
              What Seychelles is aiming to achieve in its LDN process can be summarized in the following points:
            </p>
          </Reveal>

          <div className="space-y-0 border border-wheat/50 rounded-2xl overflow-hidden bg-cream/30">
            {[
              {
                icon: TreePine,
                area: '2,870 Ha',
                text: 'Maintain forest cover through sustainable management of forest and biodiversity over an area of 2,870 Ha;',
              },
              {
                icon: Droplets,
                area: '793 Ha',
                text: 'Maintain and restore coastal wetlands and mangrove forests over an area of 793 Ha;',
              },
              {
                icon: Sprout,
                area: '682 Ha',
                text: 'Expand and promote good/smart agricultural/agronomic measures and practises over an area of 682 Ha;',
              },
              {
                icon: Building2,
                area: '5,660 Ha',
                text: 'Apply effective LDN and SLM/ land use planning and contain urban/artificial areas within an overall area of 5,660 Ha;',
              },
              {
                icon: Target,
                area: null,
                text: 'Put in place an LDN monitoring system - valorising GIS & Remote Sensing - and develop adequate human resources skills at the national level to continuously assess and review the land use land cover carrying capacity, including LDN measures of each sector annually to achieve LDN.',
              },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <Reveal key={i} delay={Math.min(i + 1, 5)}>
                  <div className={`flex items-start gap-5 p-8 md:px-10 md:py-9 ${i < 4 ? 'border-b border-wheat/50' : ''}`}>
                    <div className="w-11 h-11 rounded-xl bg-ocean/[0.07] border border-ocean/10 flex items-center justify-center flex-shrink-0">
                      <Icon size={20} className="text-ocean" strokeWidth={1.5} />
                    </div>
                    <div className="flex-1">
                      {item.area && (
                        <span className="inline-block font-serif text-sm text-ocean bg-ocean/[0.07] rounded-full px-3 py-1 mb-2">{item.area}</span>
                      )}
                      <p className="text-earth font-light text-[15px] leading-[1.8]">{item.text}</p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════ KEY LDN MEASURES ═══════ */}
      <section className="py-24 md:py-32 lg:py-40 bg-cream">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
          <Reveal className="mb-16 md:mb-20">
            <span className="inline-block text-[10px] font-medium uppercase tracking-[0.3em] text-ocean mb-6">Measures</span>
            <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl font-light text-bark leading-[1.15] tracking-tight max-w-4xl">
              Key LDN Measures <br /><span className="italic text-ocean">in Seychelles</span>
            </h2>
          </Reveal>

          <Reveal className="mb-14">
            <p className="text-earth font-light text-base md:text-lg leading-[1.85] max-w-4xl">
              The LDN measures in Seychelles are centered on the LDN hierarchy of avoid → reduce → reverse land degradation, with a strong focus on sustainable land management and ecosystem conservation. The measures identified during the Seychelles LDN Target Setting Programme include:
            </p>
          </Reveal>

          {/* Forest and biodiversity cover */}
          <Reveal className="mb-10">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-ocean/10 flex items-center justify-center">
                <TreePine size={20} className="text-ocean" strokeWidth={1.5} />
              </div>
              <h3 className="font-serif text-xl md:text-2xl text-bark">Forest and biodiversity cover</h3>
            </div>
          </Reveal>
          <div className="space-y-0 border border-wheat/50 rounded-2xl overflow-hidden bg-ivory/60 mb-14">
            {[
              'Rehabilitate and restore degraded lands on steep slopes and maintain overall forest cover;',
              'Manage invasive alien species, restoration and expansion of the protected area networks in key biodiversity areas adjoining native forests earmarked in the Seychelles Strategic Land Use Development Plan (SSLUP) Spatial Strategy Map;',
              'Improve the Forest Fire Management Plan, since forest fires are recognized as one of the main drivers of land degradation, biodiversity loss, watershed degradation, and soil erosion in the country.',
            ].map((item, i) => (
              <Reveal key={i} delay={i + 1}>
                <div className={`flex items-start gap-4 p-7 md:px-10 md:py-8 ${i < 2 ? 'border-b border-wheat/50' : ''}`}>
                  <div className="w-7 h-7 rounded-full bg-ocean/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs text-ocean font-medium">{i + 1}</span>
                  </div>
                  <p className="text-earth font-light text-[15px] leading-[1.8]">{item}</p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Wetland and mangrove cover */}
          <Reveal className="mb-10">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-ocean/10 flex items-center justify-center">
                <Droplets size={20} className="text-ocean" strokeWidth={1.5} />
              </div>
              <h3 className="font-serif text-xl md:text-2xl text-bark">Wetland and mangrove cover</h3>
            </div>
          </Reveal>
          <div className="space-y-0 border border-wheat/50 rounded-2xl overflow-hidden bg-ivory/60 mb-14">
            {[
              'Adaptation of ecosystem-based projects in wetland restoration and shoreline management plans as LDN preventive measures against saline water intrusion;',
              'Apply Ridge to Reef approaches in managing productive landscapes to achieve LDN.',
            ].map((item, i) => (
              <Reveal key={i} delay={i + 1}>
                <div className={`flex items-start gap-4 p-7 md:px-10 md:py-8 ${i < 1 ? 'border-b border-wheat/50' : ''}`}>
                  <div className="w-7 h-7 rounded-full bg-ocean/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs text-ocean font-medium">{i + 1}</span>
                  </div>
                  <p className="text-earth font-light text-[15px] leading-[1.8]">{item}</p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Agricultural land cover */}
          <Reveal className="mb-10">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-ocean/10 flex items-center justify-center">
                <Sprout size={20} className="text-ocean" strokeWidth={1.5} />
              </div>
              <h3 className="font-serif text-xl md:text-2xl text-bark">Agricultural land cover</h3>
            </div>
          </Reveal>
          <div className="space-y-0 border border-wheat/50 rounded-2xl overflow-hidden bg-ivory/60 mb-14">
            {[
              'Protect highly productive agricultural land from land conversion for development purposes;',
              'Promote SLM and good agricultural practises;',
              'Provide financial and technical incentives to farmers to maintain and encourage agronomic and agroforestry expansion with stewardship schemes.',
            ].map((item, i) => (
              <Reveal key={i} delay={i + 1}>
                <div className={`flex items-start gap-4 p-7 md:px-10 md:py-8 ${i < 2 ? 'border-b border-wheat/50' : ''}`}>
                  <div className="w-7 h-7 rounded-full bg-ocean/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs text-ocean font-medium">{i + 1}</span>
                  </div>
                  <p className="text-earth font-light text-[15px] leading-[1.8]">{item}</p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Urban - Artificial areas */}
          <Reveal className="mb-10">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-ocean/10 flex items-center justify-center">
                <Building2 size={20} className="text-ocean" strokeWidth={1.5} />
              </div>
              <h3 className="font-serif text-xl md:text-2xl text-bark">Urban - Artificial areas land cover</h3>
            </div>
          </Reveal>
          <div className="space-y-0 border border-wheat/50 rounded-2xl overflow-hidden bg-ivory/60 mb-14">
            {[
              'Prepare specific LDN land use planning and detailed urban design guidelines (scale, height, floor area ratio, plot coverage) for artificial areas /urban development, including steep slopes;',
              'Minimise impervious layers wherever possible;',
              'Define effective building plot coverage to achieve LDN;',
              'Promote vertical extension rather than horizontal sprawl of artificial areas /urban settlement expansion;',
              'Promote tree and forest conservation and native plants as soft landscaping features on at least 65 % of the overall plot area;',
              'Encourage step building design and construction adapted to contour/slope, minimise cut and fill (excavation);',
              'Encourage water sensitive urban designs and minimise impervious layers wherever possible;',
              'Implement Sustainable Urban Drainage System, using natural processes and systems to manage urban runoff water.',
            ].map((item, i) => (
              <Reveal key={i} delay={Math.min(i + 1, 5)}>
                <div className={`flex items-start gap-4 p-7 md:px-10 md:py-8 ${i < 7 ? 'border-b border-wheat/50' : ''}`}>
                  <div className="w-7 h-7 rounded-full bg-ocean/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs text-ocean font-medium">{i + 1}</span>
                  </div>
                  <p className="text-earth font-light text-[15px] leading-[1.8]">{item}</p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Key LDN Measures Images */}
          <Reveal className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            <div className="h-[350px] rounded-3xl bg-sand/20 overflow-hidden">
              <img
                src="/images/ldn/image-1.png"
                alt="Key LDN Measures"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="h-[350px] rounded-3xl bg-sand/20 overflow-hidden">
              <img
                src="/images/ldn/image-2.png"
                alt="Key LDN Measures"
                className="w-full h-full object-contain"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ═══════ LAND DEGRADATION HOTSPOTS ═══════ */}
      <section className="py-24 md:py-32 lg:py-40">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
          <Reveal className="mb-16 md:mb-20">
            <span className="inline-block text-[10px] font-medium uppercase tracking-[0.3em] text-ocean mb-6">Hotspots</span>
            <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl font-light text-bark leading-[1.15] tracking-tight max-w-4xl">
              Seychelles Land Degradation <br /><span className="italic text-ocean">Hotspots</span>
            </h2>
          </Reveal>

          <Reveal className="mb-14">
            <p className="text-earth font-light text-base md:text-lg leading-[1.85] max-w-4xl">
              Land degradation hotspots are primarily concentrated on the three main inhabited islands: Mahé, Praslin, and La Digue. These areas have been identified based on land cover changes, land productivity trends, anthropogenic pressures, and national expert knowledge.
            </p>
          </Reveal>

          <Reveal className="mb-12">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-xl bg-ocean/10 flex items-center justify-center">
                <AlertTriangle size={20} className="text-ocean" strokeWidth={1.5} />
              </div>
              <h3 className="font-serif text-xl md:text-2xl text-bark">Major Land Degradation Hotspots</h3>
            </div>
          </Reveal>

          {/* Praslin */}
          <Reveal className="mb-14">
            <div className="relative bg-bark rounded-3xl p-8 md:p-12 lg:p-14 overflow-hidden">
              <div className="absolute top-0 right-0 w-72 h-72 rounded-full bg-ocean/10 blur-3xl" />
              <div className="relative">
                <div className="flex items-center gap-3 mb-6">
                  <span className="font-serif text-4xl font-light text-reef">1</span>
                  <div>
                    <h4 className="font-serif text-xl text-ivory">Praslin</h4>
                    <span className="text-ivory/40 text-xs uppercase tracking-[0.15em]">Priority Hotspot</span>
                  </div>
                </div>
                <p className="text-ivory/60 font-light text-[15px] leading-[1.8] mb-6">
                  Praslin is considered one of the country's main land degradation hotspots due to the following factors:
                </p>
                <ul className="space-y-3 mb-6">
                  {['Recurrent forest fires;', 'Soil erosion on exposed slopes;', 'Invasion by invasive alien species;', 'Watershed degradation.'].map((item) => (
                    <li key={item} className="flex items-start gap-3 text-ivory/60 font-light text-[15px] leading-[1.8]">
                      <span className="w-1.5 h-1.5 rounded-full bg-reef mt-2.5 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="text-ivory/50 font-light text-[15px] leading-[1.8]">
                  The La Hauteur (Midlands) watershed is often cited as a particularly affected area. Forest fires have left soils bare and unstable, increasing surface runoff and the transport of sediments to adjacent coastal coral reefs.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Mahé & La Digue */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
            {/* Mahé */}
            <Reveal>
              <div className="border border-wheat/50 rounded-2xl p-8 md:p-10 h-full bg-cream/20">
                <div className="flex items-center gap-3 mb-6">
                  <span className="font-serif text-4xl font-light text-ocean/30">2</span>
                  <div>
                    <div className="flex items-center gap-2">
                      <MapPin size={16} className="text-ocean/50" strokeWidth={1.5} />
                      <h4 className="font-serif text-xl text-bark">Mahé</h4>
                    </div>
                  </div>
                </div>
                <p className="text-earth font-light text-[15px] leading-[1.8] mb-5">
                  On Mahé, the main hotspots are associated with:
                </p>
                <ul className="space-y-3 mb-5">
                  {['Urban and tourism development;', 'Forest conversion for housing and infrastructure;', 'Landslides and rockfalls on steep slopes;', 'Forest fires in certain mountainous areas.'].map((item) => (
                    <li key={item} className="flex items-start gap-3 text-earth font-light text-[15px] leading-[1.8]">
                      <span className="w-1.5 h-1.5 rounded-full bg-ocean/40 mt-2.5 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="text-earth/70 font-light text-[14px] leading-[1.8]">
                  Upper watershed areas are particularly sensitive, as their degradation directly affects the island's water resources.
                </p>
              </div>
            </Reveal>

            {/* La Digue */}
            <Reveal delay={1}>
              <div className="border border-wheat/50 rounded-2xl p-8 md:p-10 h-full bg-cream/20">
                <div className="flex items-center gap-3 mb-6">
                  <span className="font-serif text-4xl font-light text-ocean/30">3</span>
                  <div>
                    <div className="flex items-center gap-2">
                      <MapPin size={16} className="text-ocean/50" strokeWidth={1.5} />
                      <h4 className="font-serif text-xl text-bark">La Digue</h4>
                    </div>
                  </div>
                </div>
                <p className="text-earth font-light text-[15px] leading-[1.8] mb-5">
                  Although pressures are more localized, they include:
                </p>
                <ul className="space-y-3">
                  {['Tourism development;', 'Coastal erosion;', 'Loss of natural vegetation;', 'Invasive species.'].map((item) => (
                    <li key={item} className="flex items-start gap-3 text-earth font-light text-[15px] leading-[1.8]">
                      <span className="w-1.5 h-1.5 rounded-full bg-ocean/40 mt-2.5 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ═══════ PRIORITY HOTSPOTS ═══════ */}
      <section className="py-24 md:py-32 lg:py-40 bg-cream">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
          <Reveal className="mb-16 md:mb-20">
            <span className="inline-block text-[10px] font-medium uppercase tracking-[0.3em] text-ocean mb-6">Interventions</span>
            <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl font-light text-bark leading-[1.15] tracking-tight max-w-4xl">
              Priority Hotspots for LDN <br /><span className="italic text-ocean">Interventions in Seychelles</span>
            </h2>
          </Reveal>

          <Reveal className="mb-12">
            <p className="text-earth font-light text-base md:text-lg leading-[1.85] max-w-4xl">
              The LDN assessment recommends prioritizing restoration efforts in:
            </p>
          </Reveal>

          <div className="space-y-0 border border-wheat/50 rounded-2xl overflow-hidden bg-ivory/60 mb-12">
            {[
              'Forest areas degraded by fire;',
              'Strategic watersheds that support water supply;',
              'Areas invaded by invasive alien species;',
              'Erosion-prone slopes;',
              'Areas where urban expansion encroaches upon natural ecosystems.',
            ].map((item, i) => (
              <Reveal key={i} delay={Math.min(i + 1, 5)}>
                <div className={`flex items-start gap-5 p-7 md:px-10 md:py-8 ${i < 4 ? 'border-b border-wheat/50' : ''}`}>
                  <div className="w-8 h-8 rounded-full bg-ocean/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="font-serif text-sm text-ocean font-semibold">{i + 1}</span>
                  </div>
                  <p className="text-earth font-light text-[15px] leading-[1.8]">{item}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mb-12">
            <p className="text-earth font-light text-base md:text-lg leading-[1.85] max-w-4xl">
              Targeting these priority areas will contribute to restoring ecosystem functions, reducing land degradation, and advancing progress toward Land Degradation Neutrality (LDN) in Seychelles.
            </p>
          </Reveal>

          {/* Priority Interventions Image */}
          <Reveal>
            <img
              src="/images/ldn/image-3.png"
              alt="Priority Interventions"
              className="max-w-full max-h-[450px] rounded-2xl mx-auto block"
            />
          </Reveal>
        </div>
      </section>

      {/* ═══════ ACHIEVEMENTS ═══════ */}
      <section className="py-24 md:py-32 lg:py-40">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
          <Reveal className="mb-16 md:mb-20">
            <span className="inline-block text-[10px] font-medium uppercase tracking-[0.3em] text-ocean mb-6">Progress</span>
            <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl font-light text-bark leading-[1.15] tracking-tight max-w-4xl">
              Achievements and Accomplishments in the <br /><span className="italic text-ocean">Fight Against Land Degradation</span>
            </h2>
          </Reveal>

          <Reveal className="mb-16">
            <p className="text-earth font-light text-base md:text-lg leading-[1.85] max-w-4xl">
              Seychelles has made significant progress in combating land degradation through the implementation of its National Action Programme for Sustainable Land Management, the mainstreaming of SLM practices, strengthened forest fire management, restoration of degraded ecosystems, control of invasive species, and active participation in the UNCCD Land Degradation Neutrality process. These efforts have enhanced ecosystem resilience, improved land governance, and supported the country's commitment to achieving Land Degradation Neutrality by 2030.
            </p>
          </Reveal>

          <Reveal className="mb-14">
            <span className="inline-block text-[10px] font-medium uppercase tracking-[0.3em] text-ocean mb-4">Highlights</span>
            <h3 className="font-serif text-2xl md:text-3xl font-light text-bark leading-[1.2] tracking-tight max-w-3xl">
              Highlights on the Fight Against Land Degradation in Seychelles
            </h3>
          </Reveal>

          <div className="space-y-14">
            {/* 1. UNCCD */}
            <Reveal>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">
                <div className="lg:col-span-4 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-ocean/10 flex items-center justify-center flex-shrink-0">
                    <FileCheck size={20} className="text-ocean" strokeWidth={1.5} />
                  </div>
                  <h4 className="font-serif text-lg text-bark pt-1">Ratification and Active Implementation of the UNCCD</h4>
                </div>
                <div className="lg:col-span-8 space-y-3">
                  <p className="text-earth font-light text-[15px] leading-[1.8]">Seychelles ratified the United Nations Convention to Combat Desertification (UNCCD) in 1997 and has remained an active Party since then.</p>
                  <p className="text-earth font-light text-[15px] leading-[1.8]">The country has progressively integrated land degradation concerns into national environmental and development policies.</p>
                </div>
              </div>
            </Reveal>

            {/* 2. NAP */}
            <Reveal>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start border-t border-wheat/40 pt-14">
                <div className="lg:col-span-4 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-ocean/10 flex items-center justify-center flex-shrink-0">
                    <Compass size={20} className="text-ocean" strokeWidth={1.5} />
                  </div>
                  <h4 className="font-serif text-lg text-bark pt-1">Development and Adoption of the National Action Programme (NAP)</h4>
                </div>
                <div className="lg:col-span-8 space-y-3">
                  <p className="text-earth font-light text-[15px] leading-[1.8]">Seychelles developed and aligned its National Action Programme (NAP) for Sustainable Land Management (SLM) to address land degradation challenges.</p>
                  <p className="text-earth font-light text-[15px] leading-[1.8]">In 2012, the NAP was approved at the Cabinet level and incorporated into the Seychelles Sustainable Development Strategy.</p>
                  <p className="text-earth font-light text-[15px] leading-[1.8]">The NAP established strategic goals covering land-use planning, watershed management, sustainable agriculture, coastal development, water resource management, and climate change adaptation.</p>
                </div>
              </div>
            </Reveal>

            {/* 3. SLM */}
            <Reveal>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start border-t border-wheat/40 pt-14">
                <div className="lg:col-span-4 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-ocean/10 flex items-center justify-center flex-shrink-0">
                    <Handshake size={20} className="text-ocean" strokeWidth={1.5} />
                  </div>
                  <h4 className="font-serif text-lg text-bark pt-1">Mainstreaming Sustainable Land Management (SLM)</h4>
                </div>
                <div className="lg:col-span-8 space-y-3">
                  <p className="text-earth font-light text-[15px] leading-[1.8]">Through UNDP-GEF-supported projects, Seychelles strengthened its national capacity to implement SLM principles.</p>
                  <p className="text-earth font-light text-[15px] leading-[1.8]">SLM has been integrated into national policies, planning processes, and environmental management frameworks.</p>
                  <p className="text-earth font-light text-[15px] leading-[1.8]">The country established mechanisms to ensure that land-use decisions increasingly consider sustainability and ecosystem protection.</p>
                </div>
              </div>
            </Reveal>

            {/* 4. Forest Fire */}
            <Reveal>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start border-t border-wheat/40 pt-14">
                <div className="lg:col-span-4 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-ocean/10 flex items-center justify-center flex-shrink-0">
                    <Flame size={20} className="text-ocean" strokeWidth={1.5} />
                  </div>
                  <h4 className="font-serif text-lg text-bark pt-1">Strengthening Forest Fire Management</h4>
                </div>
                <div className="lg:col-span-8 space-y-3">
                  <p className="text-earth font-light text-[15px] leading-[1.8]">Forest fires were identified as a major driver of land degradation.</p>
                  <p className="text-earth font-light text-[15px] leading-[1.8]">Achievements include:</p>
                  <ul className="space-y-2 ml-4">
                    {['National forest fire risk assessments;', 'Review of institutional firefighting capacity;', 'Updating forest fire contingency plans;', 'Research on rehabilitation of fire-affected lands.'].map((item) => (
                      <li key={item} className="flex items-start gap-2 text-earth font-light text-[15px] leading-[1.8]">
                        <span className="text-ocean/50 mt-1">—</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                  <p className="text-earth font-light text-[15px] leading-[1.8]">These actions have improved preparedness and response to wildfire-related land degradation.</p>
                </div>
              </div>
            </Reveal>

            {/* 5. Restoration */}
            <Reveal>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start border-t border-wheat/40 pt-14">
                <div className="lg:col-span-4 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-ocean/10 flex items-center justify-center flex-shrink-0">
                    <TreeDeciduous size={20} className="text-ocean" strokeWidth={1.5} />
                  </div>
                  <h4 className="font-serif text-lg text-bark pt-1">Restoration and Rehabilitation of Degraded Areas</h4>
                </div>
                <div className="lg:col-span-8 space-y-3">
                  <p className="text-earth font-light text-[15px] leading-[1.8]">Implementation of rehabilitation measures in degraded forest and watershed areas.</p>
                  <p className="text-earth font-light text-[15px] leading-[1.8]">Research and pilot actions on post-fire ecosystem restoration.</p>
                  <p className="text-earth font-light text-[15px] leading-[1.8]">Increased attention to erosion control and restoration of ecosystem services in vulnerable landscapes.</p>
                </div>
              </div>
            </Reveal>

            {/* 6. IAS */}
            <Reveal>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start border-t border-wheat/40 pt-14">
                <div className="lg:col-span-4 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-ocean/10 flex items-center justify-center flex-shrink-0">
                    <Bug size={20} className="text-ocean" strokeWidth={1.5} />
                  </div>
                  <h4 className="font-serif text-lg text-bark pt-1">Management of Invasive Alien Species (IAS)</h4>
                </div>
                <div className="lg:col-span-8 space-y-3">
                  <p className="text-earth font-light text-[15px] leading-[1.8]">Seychelles conducted assessments on the impacts of invasive alien species on forests and land resources.</p>
                  <p className="text-earth font-light text-[15px] leading-[1.8]">Programmes have been implemented to control invasive creepers and restore native ecosystems, reducing a major pressure on land productivity and biodiversity.</p>
                </div>
              </div>
            </Reveal>

            {/* 7. Agriculture */}
            <Reveal>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start border-t border-wheat/40 pt-14">
                <div className="lg:col-span-4 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-ocean/10 flex items-center justify-center flex-shrink-0">
                    <Wheat size={20} className="text-ocean" strokeWidth={1.5} />
                  </div>
                  <h4 className="font-serif text-lg text-bark pt-1">Promotion of Sustainable Agriculture and Soil Conservation</h4>
                </div>
                <div className="lg:col-span-8 space-y-3">
                  <p className="text-earth font-light text-[15px] leading-[1.8]">Development of guidelines and best practices for soil conservation and soil fertility management.</p>
                  <p className="text-earth font-light text-[15px] leading-[1.8]">Support provided to farmers to adopt sustainable agricultural practices that reduce erosion and maintain land productivity.</p>
                </div>
              </div>
            </Reveal>

            {/* 8. LDN Programme */}
            <Reveal>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start border-t border-wheat/40 pt-14">
                <div className="lg:col-span-4 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-ocean/10 flex items-center justify-center flex-shrink-0">
                    <Target size={20} className="text-ocean" strokeWidth={1.5} />
                  </div>
                  <h4 className="font-serif text-lg text-bark pt-1">Participation in the Land Degradation Neutrality (LDN) Programme</h4>
                </div>
                <div className="lg:col-span-8 space-y-3">
                  <p className="text-earth font-light text-[15px] leading-[1.8]">Seychelles joined the UNCCD LDN Target Setting Programme and established national LDN targets aligned with SDG 15.3.</p>
                  <p className="text-earth font-light text-[15px] leading-[1.8]">National assessments identified degradation hotspots and priority actions for restoration, conservation, and sustainable land management.</p>
                  <p className="text-earth font-light text-[15px] leading-[1.8]">LDN principles are now being integrated into planning and monitoring systems.</p>
                </div>
              </div>
            </Reveal>

            {/* 9. Protected Areas */}
            <Reveal>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start border-t border-wheat/40 pt-14">
                <div className="lg:col-span-4 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-ocean/10 flex items-center justify-center flex-shrink-0">
                    <Shield size={20} className="text-ocean" strokeWidth={1.5} />
                  </div>
                  <h4 className="font-serif text-lg text-bark pt-1">Expansion of Protected Areas and Ecosystem Conservation</h4>
                </div>
                <div className="lg:col-span-8 space-y-3">
                  <p className="text-earth font-light text-[15px] leading-[1.8]">Strengthening of terrestrial and coastal protected areas.</p>
                  <p className="text-earth font-light text-[15px] leading-[1.8]">Integration of biodiversity conservation into land, water, and coastal planning processes.</p>
                  <p className="text-earth font-light text-[15px] leading-[1.8]">Enhanced protection of watersheds and forest ecosystems that provide critical ecosystem services.</p>
                </div>
              </div>
            </Reveal>

            {/* 10. Monitoring */}
            <Reveal>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start border-t border-wheat/40 pt-14">
                <div className="lg:col-span-4 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-ocean/10 flex items-center justify-center flex-shrink-0">
                    <Globe2 size={20} className="text-ocean" strokeWidth={1.5} />
                  </div>
                  <h4 className="font-serif text-lg text-bark pt-1">Improved Monitoring and Reporting under UNCCD</h4>
                </div>
                <div className="lg:col-span-8 space-y-3">
                  <p className="text-earth font-light text-[15px] leading-[1.8]">Establishment of national systems for monitoring land degradation using indicators such as land cover, land productivity, and soil organic carbon.</p>
                  <p className="text-earth font-light text-[15px] leading-[1.8]">Ongoing efforts to strengthen data collection, reporting, and institutional coordination for UNCCD reporting cycles.</p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
} 