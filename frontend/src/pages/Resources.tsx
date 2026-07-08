import { useEffect, useRef, useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import api from '@/services/api';
import { FileText, Download, FileSpreadsheet, Image, Archive, File, FolderOpen, Loader2 } from 'lucide-react';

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

interface ResourceFile {
  name: string;
  filename: string;
  ext: string;
  size: number;
  sizeFormatted: string;
}

interface CategoryGroup {
  key: string;
  label: string;
  files: ResourceFile[];
}

function getFileIcon(ext: string) {
  switch (ext) {
    case 'pdf':
      return FileText;
    case 'xlsx':
    case 'xls':
    case 'csv':
      return FileSpreadsheet;
    case 'png':
    case 'jpg':
    case 'jpeg':
    case 'svg':
    case 'webp':
      return Image;
    case 'zip':
    case 'rar':
    case '7z':
      return Archive;
    default:
      return File;
  }
}

function getFileColor(ext: string): string {
  switch (ext) {
    case 'pdf':
      return 'text-red-500/70';
    case 'xlsx':
    case 'xls':
    case 'csv':
      return 'text-emerald-500/70';
    case 'png':
    case 'jpg':
    case 'jpeg':
    case 'svg':
    case 'webp':
      return 'text-amber-500/70';
    case 'zip':
    case 'rar':
    case '7z':
      return 'text-violet-500/70';
    default:
      return 'text-ocean/60';
  }
}

export default function Resources() {
  const [groups, setGroups] = useState<CategoryGroup[]>([]);
  const [activeTab, setActiveTab] = useState('reports');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get<CategoryGroup[]>('/resources').then((res) => {
      setGroups(res.data);
      setLoading(false);
    }).catch(() => {
      setLoading(false);
    });
  }, []);

  const activeGroup = groups.find((g) => g.key === activeTab);

  return (
    <div className="bg-ivory text-bark font-sans antialiased paper-texture">
      <Navbar />

      {/* ═══════ HERO ═══════ */}
      <section className="relative pt-40 pb-16 md:pt-48 md:pb-20">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
          <Reveal>
            <span className="inline-flex items-center gap-2 text-[10px] font-sans font-medium uppercase tracking-[0.25em] text-ocean border border-ocean/30 rounded-full px-4 py-2 bg-ivory/50 backdrop-blur-sm mb-8">
              <span className="w-1.5 h-1.5 bg-ocean rounded-full" />
              Resources
            </span>
          </Reveal>
          <Reveal delay={1}>
            <h1 className="max-w-5xl font-serif text-3xl md:text-5xl lg:text-6xl font-light text-bark leading-[1.1] tracking-tight">
              Reports, Studies, and Strategies on <span className="text-ocean italic">Land Degradation Neutrality (LDN) in Seychelles</span>
            </h1>
          </Reveal>
        </div>
      </section>

      {/* ═══════ INTRO ═══════ */}
      <section className="pb-12 md:pb-16">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
          <Reveal>
            <p className="text-earth font-light text-base md:text-lg leading-[1.85] max-w-4xl">
              Access reports, studies, strategic documents, and knowledge resources related to Land Degradation Neutrality (LDN) in Seychelles. Download documents to deepen your understanding of land degradation, sustainable land management, ecosystem restoration, and national efforts to achieve LDN.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ═══════ TABS + FILE LIST ═══════ */}
      <section className="pb-24 md:pb-32 lg:pb-40">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
          <Reveal>
            <div className="border border-wheat/50 rounded-2xl overflow-hidden bg-cream/40">
              {/* Tab Bar — all 4 tabs on one line */}
              <div className="flex border-b border-wheat/50 overflow-x-auto scrollbar-none">
                {groups.map((g) => (
                  <button
                    key={g.key}
                    onClick={() => setActiveTab(g.key)}
                    className={`flex-1 min-w-0 px-4 md:px-6 py-4 md:py-5 text-center whitespace-nowrap transition-all duration-300 border-b-2 ${
                      activeTab === g.key
                        ? 'border-ocean bg-ocean/[0.04]'
                        : 'border-transparent hover:bg-sand/30'
                    }`}
                  >
                    <span className={`text-[13px] md:text-sm font-medium transition-colors duration-300 ${
                      activeTab === g.key ? 'text-ocean' : 'text-earth/60'
                    }`}>
                      {g.key === 'reports' ? 'Reports' :
                       g.key === 'strategies' ? 'Strategies' :
                       g.key === 'multimedia' ? 'Multimedia' : 'Maps'}
                    </span>
                  </button>
                ))}
              </div>

              {/* Full category name */}
              <div className="px-6 md:px-10 py-5 border-b border-wheat/40 bg-ivory/30">
                <h3 className="font-serif text-lg md:text-xl font-medium text-bark">
                  {activeGroup?.label}
                </h3>
              </div>

              {/* File List — scrollable container */}
              <div className="max-h-[600px] overflow-y-auto">
                {loading ? (
                  <div className="flex items-center justify-center py-20">
                    <Loader2 size={24} className="text-ocean/40 animate-spin" />
                  </div>
                ) : activeGroup && activeGroup.files.length > 0 ? (
                  <div>
                    {activeGroup.files.map((file, i) => {
                      const Icon = getFileIcon(file.ext);
                      const iconColor = getFileColor(file.ext);
                      return (
                        <div
                          key={file.filename}
                          className={`flex items-center gap-4 px-6 md:px-10 py-4 md:py-5 hover:bg-ocean/[0.03] transition-colors duration-200 ${
                            i < activeGroup.files.length - 1 ? 'border-b border-wheat/30' : ''
                          }`}
                        >
                          {/* File icon */}
                          <div className="w-10 h-10 rounded-xl bg-ivory border border-wheat/50 flex items-center justify-center flex-shrink-0">
                            <Icon size={18} className={iconColor} strokeWidth={1.5} />
                          </div>

                          {/* File name */}
                          <div className="flex-1 min-w-0">
                            <p className="text-bark text-[15px] font-medium truncate" title={file.name}>
                              {file.name}
                            </p>
                          </div>

                          {/* File type badge */}
                          <span className="hidden sm:inline-flex items-center text-[11px] font-medium text-earth/50 bg-sand/50 rounded px-2.5 py-1 flex-shrink-0 uppercase">
                            .{file.ext}
                          </span>

                          {/* File size */}
                          <span className="hidden md:block text-[13px] text-earth/50 font-light flex-shrink-0 tabular-nums min-w-[60px] text-right">
                            {file.sizeFormatted}
                          </span>

                          {/* Download button */}
                          <a
                            href={`/api/resources/download/${activeTab}/${encodeURIComponent(file.filename)}`}
                            download
                            className="w-9 h-9 rounded-lg bg-ocean/[0.07] border border-ocean/10 flex items-center justify-center flex-shrink-0 hover:bg-ocean/10 hover:border-ocean/20 transition-all duration-300 group"
                          >
                            <Download size={16} className="text-ocean/60 group-hover:text-ocean transition-colors duration-300" strokeWidth={1.5} />
                          </a>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  /* Empty state */
                  <div className="flex flex-col items-center justify-center py-20">
                    <div className="w-14 h-14 rounded-2xl bg-sand/40 border border-wheat/40 flex items-center justify-center mb-4">
                      <FolderOpen size={24} className="text-earth/30" strokeWidth={1.5} />
                    </div>
                    <p className="text-earth/40 text-sm font-light">No documents are currently available in this category.</p>
                  </div>
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <Footer />
    </div>
  );
}