import { useState, useEffect, useRef, useCallback } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import {
  Eye, Mouse,
  HeartHandshake, LandPlot, FileText, Brain,
} from 'lucide-react';

/* ─── Reveal wrapper ─── */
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

/* ─── Manifesto line (hero entrance) ─── */
function ManifestoLine({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div ref={ref} className={`manifesto-line ${isVisible ? 'visible' : ''} ${className}`}>
      {children}
    </div>
  );
}




/* ─── Page ─── */
export default function Home() {
  const [heroImgStyle, setHeroImgStyle] = useState<React.CSSProperties>({});

  // Hero parallax
  const handleScroll = useCallback(() => {
    if (window.scrollY < window.innerHeight) {
      setHeroImgStyle({
        transform: `scale(${1 + window.scrollY * 0.0002}) translateY(${window.scrollY * 0.15}px)`,
      });
    }
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  return (
    <div className="bg-ivory text-bark font-sans antialiased paper-texture">
      <Navbar />

      {/* ═══════ HERO ═══════ */}
      <section id="hero" className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/seychelles/1.png"
            alt="Côte des Seychelles"
            className="hero-image w-full h-full object-cover"
            style={heroImgStyle}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ivory via-ivory/80 to-ivory/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-ivory via-transparent to-ivory/30" />
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-20 pt-32 pb-20 md:pt-40 md:pb-28">
          <ManifestoLine className="mb-8">
            <span className="inline-flex items-center gap-2 text-[10px] font-sans font-medium uppercase tracking-[0.25em] text-ocean border border-ocean/30 rounded-full px-4 py-2 bg-ivory/50 backdrop-blur-sm">
              <span className="w-1.5 h-1.5 bg-ocean rounded-full" />
              Project UMBRELLA — Seychelles
            </span>
          </ManifestoLine>

          <h1 className="max-w-3xl">
            <ManifestoLine>
              <span className="block font-serif text-4xl md:text-6xl lg:text-7xl font-light text-bark leading-[1.1] tracking-tight">
                Protecting Nature
              </span>
            </ManifestoLine>
            <ManifestoLine>
              <span className="block font-serif text-4xl md:text-6xl lg:text-7xl font-light text-bark leading-[1.1] tracking-tight mt-1">
                Across the Archipelago for
              </span>
            </ManifestoLine>
            <ManifestoLine>
              <span className="block font-serif text-4xl md:text-6xl lg:text-7xl font-light leading-[1.1] tracking-tight mt-1">
                <span className="text-ocean italic">Future Generations.</span>
              </span>
            </ManifestoLine>
          </h1>

          <ManifestoLine className="mt-10 max-w-lg">
            <p className="text-base md:text-lg text-earth font-light leading-relaxed">
              This platform was developed under the Umbrella Project, an initiative funded by the Global Environment Facility (GEF) and implemented by the United Nations Environment Programme (UNEP). It is dedicated to monitoring land degradation and tracking progress towards achieving Land Degradation Neutrality (LDN) in Seychelles.
            </p>
          </ManifestoLine>

          <ManifestoLine className="mt-20 hidden md:flex items-center gap-3 text-earth/50">
            <div className="scroll-indicator">
              <Mouse size={18} />
            </div>
            <span className="text-[10px] uppercase tracking-[0.2em] font-medium">Discover</span>
          </ManifestoLine>
        </div>
      </section>

      {/* ═══════ ABOUT THE PROJECT ═══════ */}
      <section className="py-24 md:py-32 lg:py-40">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
          <Reveal className="mb-20 md:mb-28">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
              <div>
                <span className="inline-block text-[10px] font-medium uppercase tracking-[0.3em] text-ocean mb-6">About the Project</span>
                <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl font-light text-bark leading-[1.15] tracking-tight">
                  Strengthening <br /><span className="italic text-ocean">Land Degradation</span><br /> Neutrality in Seychelles
                </h2>
              </div>
              <div className="space-y-6">
                <p className="text-earth font-light text-base md:text-lg leading-[1.85]">
                  The Umbrella Project is a national initiative aimed at strengthening the country&apos;s institutional and technical capacities to support informed decision-making and effective implementation of actions towards Land Degradation Neutrality (LDN).
                </p>
                <div className="flex items-start gap-3 py-4 border-l-2 border-ocean/30 pl-5">
                  <HeartHandshake size={20} className="text-sage mt-0.5 flex-shrink-0" strokeWidth={1.5} />
                  <p className="text-earth font-light text-[15px] leading-[1.8]">
                    The project is implemented by the <strong className="font-medium text-bark">Ministry of Agriculture, Climate Change, and Environment</strong> of Seychelles, with technical support from the <strong className="font-medium text-bark">Sahara and Sahel Observatory (OSS)</strong>.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* UNCCD Commitment - Dark Section */}
          <Reveal>
            <div className="relative bg-bark rounded-3xl p-8 md:p-14 lg:p-16 overflow-hidden">
              <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-ocean/10 blur-3xl" />
              <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
                <div className="lg:col-span-5">
                  <div className="inline-flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.25em] text-ivory/50 border border-ivory/15 rounded-full px-4 py-2 mb-8">
                    <span className="w-1.5 h-1.5 bg-reef rounded-full" />
                    Since 1997
                  </div>
                  <h3 className="font-serif text-2xl md:text-3xl lg:text-4xl font-light text-ivory leading-[1.2] tracking-tight">
                    Committed to the <span className="italic text-reef">UNCCD</span>
                  </h3>
                </div>
                <div className="lg:col-span-7">
                  <p className="text-ivory/60 font-light text-base leading-[1.85]">
                    Since acceding to the United Nations Convention to Combat Desertification (UNCCD) in 1997, the Republic of Seychelles has demonstrated its commitment to addressing land degradation through a range of government-led programmes and projects supported by international partners, including the GEF and UNDP.
                  </p>
                  <p className="text-ivory/60 font-light text-base leading-[1.85] mt-5">
                    In line with the <strong className="font-medium text-ivory/90">2030 Agenda for Sustainable Development</strong> and the <strong className="font-medium text-ivory/90">UNCCD Strategic Framework 2018-2030</strong>, Seychelles has committed to achieving Land Degradation Neutrality as a key objective for sustainable land management and environmental resilience.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Platform Objectives */}
          <Reveal className="mt-20">
            <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-ocean mb-4">Platform Objectives</p>
            <h3 className="font-serif text-2xl md:text-3xl font-light text-bark leading-[1.2] tracking-tight mb-4">
              Tools & resources designed to
            </h3>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            {[
              {
                icon: Eye,
                title: 'Monitoring & Assessment',
                desc: 'Improve the accuracy and efficiency of land degradation monitoring and assessment',
              },
              {
                icon: LandPlot,
                title: 'Land-Use Planning',
                desc: 'Support land-use planning and sustainable land management practices',
              },
              {
                icon: FileText,
                title: 'International Reporting',
                desc: 'Facilitate national and international reporting obligations, including those under the UNCCD',
              },
              {
                icon: Brain,
                title: 'Evidence-Based Decisions',
                desc: 'Strengthen decision-making processes aimed at achieving and maintaining Land Degradation Neutrality (LDN) in Seychelles',
              },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={i + 1} className="group">
                  <div className="p-8 md:p-10 rounded-2xl border border-wheat/50 bg-cream/30 hover:bg-cream hover:border-sage/30 transition-all duration-500 h-full">
                    <div className="flex items-start gap-5">
                      <div className="w-12 h-12 rounded-2xl bg-ocean/[0.07] border border-ocean/10 flex items-center justify-center flex-shrink-0 group-hover:bg-ocean/10 group-hover:border-ocean/20 transition-all duration-500">
                        <Icon size={22} className="text-ocean" strokeWidth={1.5} />
                      </div>
                      <div>
                        <h4 className="font-serif text-xl font-medium text-bark mb-2">{item.title}</h4>
                        <p className="text-earth font-light leading-[1.7] text-[15px]">{item.desc}</p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════ LAND & ENVIRONMENT ═══════ */}
      <section className="py-24 md:py-32 lg:py-40 bg-cream">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
          <Reveal className="mb-16 md:mb-20">
            <span className="inline-block text-[10px] font-medium uppercase tracking-[0.3em] text-ocean mb-6">Land and Environment</span>
            <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl font-light text-bark leading-[1.15] tracking-tight max-w-4xl">
              Land and Environment <br /><span className="italic text-ocean">in Seychelles</span>
            </h2>
          </Reveal>

          <Reveal>
            <div className="space-y-0">
              <div className="py-10 border-b border-wheat/50">
                <p className="text-earth font-light text-base md:text-lg leading-[1.85] max-w-4xl">
                  The Republic of Seychelles is an archipelago comprising 115 islands with a total land area of approximately 455 square kilometres, scattered across an Exclusive Economic Zone (EEZ) of 1.4 million square kilometres in the Western Indian Ocean. The archipelago consists of two distinct island groups: the Inner Islands, comprising 41 granitic islands, and the Outer Islands, comprising 74 coralline islands.
                </p>
              </div>

              <div className="py-10 border-b border-wheat/50">
                <p className="text-earth font-light text-base md:text-lg leading-[1.85] max-w-4xl">
                  The granitic islands are characterized by rugged mountainous landscapes and ancient granite formations that are remnants of the supercontinent Gondwana. In contrast, the coralline islands are generally low-lying and flat, consisting of sandy soils and limestone coral foundations protected by extensive coral reef systems.
                </p>
              </div>

              <div className="py-10 border-b border-wheat/50">
                <p className="text-earth font-light text-base md:text-lg leading-[1.85] max-w-4xl">
                  As a Small Island Developing State (SIDS), Seychelles faces a range of development challenges common to island nations, including limited land and natural resources, geographic isolation, vulnerability to climate change and natural hazards, exposure to external economic shocks, and dependence on international trade. These challenges are further compounded by the country's fragile terrestrial and marine ecosystems.
                </p>
              </div>

              <div className="py-10">
                <p className="text-earth font-light text-base md:text-lg leading-[1.85] max-w-4xl">
                  Given its limited land area and unique environmental characteristics, the sustainable management of land resources is a national priority. Protecting and restoring productive landscapes is essential for maintaining biodiversity, supporting livelihoods, strengthening food and water security, and enhancing resilience to environmental change. Sustainable land management practices and efforts to achieve Land Degradation Neutrality (LDN) are therefore critical to ensuring the long-term environmental and socio-economic well-being of Seychelles.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Box 1 Image */}
          <Reveal className="mt-12">
            <img
              src="/images/home/box1.jpg"
              alt="Land and Environment in Seychelles"
              className="max-w-full max-h-[400px] rounded-2xl mx-auto block"
            />
          </Reveal>
        </div>
      </section>

      {/* ═══════ LAND DEGRADATION ═══════ */}
      <section className="py-24 md:py-32 lg:py-40">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
          <Reveal className="mb-16 md:mb-20">
            <span className="inline-block text-[10px] font-medium uppercase tracking-[0.3em] text-ocean mb-6">Environmental Challenge</span>
            <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl font-light text-bark leading-[1.15] tracking-tight max-w-4xl">
              Land Degradation <br /><span className="italic text-ocean">in Seychelles</span>
            </h2>
          </Reveal>

          <Reveal>
            <div className="space-y-0">
              <div className="py-10 border-b border-wheat/50">
                <p className="text-earth font-light text-base md:text-lg leading-[1.85] max-w-4xl">
                  Land degradation is an emerging environmental challenge in Seychelles, driven by a combination of natural and human-induced factors. The country's limited land area, steep terrain, expanding urban development, agricultural activities, invasive species, and the impacts of climate change increase the vulnerability of its terrestrial ecosystems. Soil erosion, loss of vegetation cover, declining soil quality, and pressure on biodiversity can reduce the productivity and resilience of landscapes, affecting ecosystem services that support livelihoods, food security, water resources, and tourism.
                </p>
              </div>

              <div className="py-10 border-b border-wheat/50">
                <p className="text-earth font-light text-base md:text-lg leading-[1.85] max-w-4xl">
                  As a Small Island Developing State (SIDS), Seychelles recognizes the importance of sustainable land management and ecosystem restoration to safeguard its natural capital and ensure long-term environmental and socio-economic sustainability. Monitoring land degradation and implementing measures to achieve Land Degradation Neutrality (LDN) are therefore key priorities for preserving the country's unique ecosystems and supporting sustainable development.
                </p>
              </div>

              <div className="py-10 border-b border-wheat/50">
                <p className="text-earth font-light text-base md:text-lg leading-[1.85] max-w-4xl">
                  Land degradation in Seychelles manifests in several forms, reflecting the unique characteristics and pressures affecting the country's terrestrial ecosystems. The most common forms include:
                </p>
              </div>
            </div>
          </Reveal>

          {/* Degradation Forms */}
          <div className="mt-8 space-y-0 border border-wheat/50 rounded-2xl overflow-hidden bg-cream/30">
            {[
              {
                title: 'Soil erosion',
                text: 'Heavy rainfall, steep slopes, vegetation clearance, and poorly managed land-use practices can accelerate soil erosion, leading to the loss of fertile topsoil and increased sedimentation in rivers, wetlands, and coastal areas.',
              },
              {
                title: 'Loss of vegetation cover',
                text: 'Urban expansion, infrastructure development, unsustainable land-use practices, and invasive alien species can contribute to the degradation or removal of native vegetation, reducing ecosystem resilience and biodiversity.',
              },
              {
                title: 'Soil quality decline',
                text: 'Continuous land use without appropriate conservation measures may result in reduced soil fertility, organic matter depletion, and soil compaction, affecting agricultural productivity and ecosystem health.',
              },
              {
                title: 'Habitat degradation and biodiversity loss',
                text: "Land degradation can alter natural habitats and threaten endemic species by fragmenting ecosystems and facilitating the spread of invasive species, which are among the main pressures on Seychelles' biodiversity.",
              },
              {
                title: 'Coastal and watershed degradation',
                text: 'Unsustainable land management practices in upland and coastal areas can affect watershed functions, increase sediment runoff, and contribute to the degradation of sensitive coastal ecosystems such as mangroves, seagrass beds, and coral reefs.',
              },
            ].map((item, i) => (
              <Reveal key={item.title} delay={Math.min(i + 1, 5)}>
                <div className={`p-8 md:px-10 md:py-8 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-12 items-start ${i < 4 ? 'border-b border-wheat/50' : ''}`}>
                  <div className="md:col-span-4">
                    <h4 className="font-serif text-lg text-bark">{item.title}</h4>
                  </div>
                  <div className="md:col-span-8">
                    <p className="text-earth font-light text-[15px] leading-[1.8]">{item.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Closing paragraph */}
          <Reveal className="mt-10">
            <p className="text-earth font-light text-base md:text-lg leading-[1.85] max-w-4xl">
              Addressing these forms of land degradation requires integrated land management approaches, ecosystem restoration efforts, and continuous monitoring to support informed decision-making and progress toward Land Degradation Neutrality (LDN) in Seychelles.
            </p>
          </Reveal>

          {/* Land Degradation Images */}
          <Reveal className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            <img
              src="/images/home/land-degradation-1.jpg"
              alt="Land degradation in Seychelles"
              className="max-w-full max-h-[350px] rounded-2xl mx-auto block"
            />
            <img
              src="/images/home/land-degradation-3.jpg"
              alt="Land degradation in Seychelles"
              className="max-w-full max-h-[350px] rounded-2xl mx-auto block"
            />
          </Reveal>
        </div>
      </section>

      {/* ═══════ LDN PLATFORM ROLE ═══════ */}
      <section className="py-24 md:py-32 lg:py-40 bg-cream">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
          <Reveal className="mb-16 md:mb-20">
            <span className="inline-block text-[10px] font-medium uppercase tracking-[0.3em] text-ocean mb-6">The Platform</span>
            <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl font-light text-bark leading-[1.15] tracking-tight max-w-4xl">
              The Role of the LDN Platform <br /><span className="italic text-ocean">in Seychelles</span>
            </h2>
          </Reveal>

          <Reveal>
            <p className="text-earth font-light text-base md:text-lg leading-[1.85] max-w-4xl">
              The Seychelles LDN Platform serves as a centralized system for monitoring land degradation, integrating environmental, geospatial, and hydrological data into a single access point.
            </p>
          </Reveal>

          <Reveal className="mt-10">
            <p className="text-earth font-light text-base md:text-lg leading-[1.85] max-w-4xl">
              Through automated processes, the platform provides access to data and information resources aligned with the strategic objectives and reporting indicators of the United Nations Convention to Combat Desertification (UNCCD). In doing so, it contributes to:
            </p>
          </Reveal>

          {/* Contribution List */}
          <div className="mt-8 space-y-0 border border-wheat/50 rounded-2xl overflow-hidden bg-ivory/60">
            {[
              'Improving the accuracy of land degradation monitoring at both national and regional levels.',
              'Supporting sustainable land-use planning and agricultural management.',
              'Facilitating the measurement and reporting of progress towards Land Degradation Neutrality (LDN) through Sustainable Development Goal (SDG) Indicator 15.3.1.',
              'Strengthening evidence-based decision-making for environmental policies and land restoration strategies.',
            ].map((item, i) => (
              <Reveal key={i} delay={i + 1}>
                <div className={`flex items-start gap-4 p-8 md:px-10 md:py-8 ${i < 3 ? 'border-b border-wheat/50' : ''}`}>
                  <div className="w-8 h-8 rounded-full bg-ocean/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="font-serif text-sm text-ocean font-semibold">{i + 1}</span>
                  </div>
                  <p className="text-earth font-light text-[15px] leading-[1.8]">{item}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-10">
            <p className="text-earth font-light text-base md:text-lg leading-[1.85] max-w-4xl">
              By transforming data into actionable information, the platform enables Seychelles stakeholders involved in combating desertification and promoting sustainable land management to better understand land degradation dynamics and implement effective measures towards achieving Land Degradation Neutrality (LDN).
            </p>
          </Reveal>

          {/* LDN Platform Image */}
          <Reveal className="mt-12">
            <img
              src="/images/home/picture-4.png"
              alt="The Role of the LDN Platform in Seychelles"
              className="max-w-full max-h-[400px] rounded-2xl mx-auto block"
            />
          </Reveal>
        </div>
      </section>

      {/* ═══════ UMBRELLA PROJECT ═══════ */}
      <section className="py-24 md:py-32 lg:py-40">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
          <Reveal className="mb-16 md:mb-20">
            <span className="inline-block text-[10px] font-medium uppercase tracking-[0.3em] text-ocean mb-6">The Project</span>
            <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl font-light text-bark leading-[1.15] tracking-tight max-w-4xl">
              The Umbrella Project <br /><span className="italic text-ocean">in Seychelles</span>
            </h2>
          </Reveal>

          {/* Overall Objective - Dark Block */}
          <Reveal className="mb-16">
            <div className="relative bg-bark rounded-3xl p-8 md:p-14 lg:p-16 overflow-hidden">
              <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-ocean/10 blur-3xl" />
              <div className="relative">
                <div className="inline-flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.25em] text-ivory/50 border border-ivory/15 rounded-full px-4 py-2 mb-8">
                  <span className="w-1.5 h-1.5 bg-reef rounded-full" />
                  Overall Objective
                </div>
                <p className="text-ivory/70 font-light text-base md:text-lg leading-[1.85] max-w-3xl">
                  The Umbrella Project aims to strengthen the institutional and professional capacities of participating countries to improve monitoring and reporting under the United Nations Convention to Combat Desertification (UNCCD). The project seeks to support African countries in achieving and sustaining global environmental protection goals.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Objectives and Key Actions */}
          <Reveal className="mb-16 md:mb-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
              <div className="lg:col-span-4">
                <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-ocean mb-4">Objectives & Key Actions</p>
                <h3 className="font-serif text-2xl md:text-3xl font-light text-bark leading-[1.2] tracking-tight">
                  Objectives and Key Actions of the Umbrella Project in Seychelles
                </h3>
              </div>
              <div className="lg:col-span-8">
                <p className="text-earth font-light text-base md:text-lg leading-[1.85]">
                  Led by the Ministry of Environment, Climate Change, and Natural Resources of Seychelles, with technical support from the Sahara and Sahel Observatory (OSS), the Umbrella Project aims to support Seychelles in fulfilling its commitments under the United Nations Convention to Combat Desertification (UNCCD).
                </p>
                <p className="text-earth font-light text-base md:text-lg leading-[1.85] mt-6">
                  This support is provided through the establishment of a permanent Land Degradation Neutrality (LDN) monitoring and reporting mechanism, as well as the implementation of actions aimed at maintaining and enhancing the quality and quantity of land resources to achieve Land Degradation Neutrality (LDN).
                </p>
              </div>
            </div>
          </Reveal>

          {/* Actors and Beneficiaries */}
          <Reveal className="mb-12">
            <span className="inline-block text-[10px] font-medium uppercase tracking-[0.3em] text-ocean mb-4">Stakeholders</span>
            <h3 className="font-serif text-2xl md:text-3xl font-light text-bark leading-[1.2] tracking-tight max-w-3xl mb-10">
              Actors and Beneficiaries
            </h3>
          </Reveal>

          <Reveal className="mb-12">
            <p className="text-earth font-light text-base md:text-lg leading-[1.85] max-w-4xl">
              The main actors and beneficiaries of the Umbrella project are primarily members of the LDN 2030 Targets Reporting Committee (LDN 2030 TRC), led by the Ministry of Environment, Climate Change, and Natural Resources of Seychelles. This Committee is formed by a spectrum of relevant stakeholders from the different other ministries, authorities, or agencies involved in the key sectors of sustainable land management, notably environment, agriculture, land management, land use planning, and development control.
            </p>
          </Reveal>

          <Reveal className="mb-8">
            <p className="text-earth font-light text-[15px] leading-[1.8] max-w-4xl">
              A non-exhaustive list is provided below:
            </p>
          </Reveal>

          {/* Actors List */}
          <div className="space-y-0 border border-wheat/50 rounded-2xl overflow-hidden bg-cream/30">
            {[
              { label: 'UNCCD Focal Point', desc: 'Chairman of the LDN 2030 TRC, who is the connection between the Government of Seychelles and the Convention (UNCCD)' },
              { label: 'Department of Environment', desc: 'Forestry Section' },
              { label: 'Department of Climate Change' },
              { label: 'Praslin and La Digue Environment Coordinating Office' },
              { label: 'Department of Agriculture' },
              { label: 'Department of Lands (DL)', desc: 'Ministry of Lands and Housing (MLH)' },
              { label: 'Seychelles Parks and Gardens Authority (SPGA)' },
              { label: 'Terrestrial Restoration Society of Seychelles (TRASS)' },
              { label: 'Seychelles Farmers Associations' },
              { label: 'NGOs, Private Entities and Initiatives' },
              { label: 'Projects and initiatives management', desc: 'Ridge to Reef (R2R), Ecosystem-Based Adaptation to climate change (EbA), etc.' },
            ].map((item, i) => (
              <Reveal key={i} delay={Math.min(i + 1, 5)}>
                <div className={`flex flex-col md:flex-row md:items-start gap-2 md:gap-6 p-6 md:px-10 md:py-7 ${i < 10 ? 'border-b border-wheat/50' : ''}`}>
                  <div className="flex items-start gap-3 md:w-2/5 flex-shrink-0">
                    <div className="w-2 h-2 rounded-full bg-ocean/40 mt-2 flex-shrink-0" />
                    <h4 className="font-medium text-bark text-[15px] leading-tight">{item.label}</h4>
                  </div>
                  {item.desc && (
                    <p className="text-earth/70 font-light text-sm leading-[1.7] md:pt-0.5">{item.desc}</p>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
