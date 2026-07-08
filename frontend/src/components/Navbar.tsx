import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Lock, ChevronDown, Map, Eye, BarChart3, LayoutDashboard } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [visible, setVisible] = useState(true);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const location = useLocation();
  const dropdownTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setIsOpen(false);
    setOpenDropdown(null);
  }, [location]);

  useEffect(() => {
    let lastScroll = 0;
    const handleScroll = () => {
      const current = window.scrollY;
      setVisible(current <= 100 || current < lastScroll);
      lastScroll = current;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleDropdownEnter = (name: string) => {
    if (dropdownTimeout.current) clearTimeout(dropdownTimeout.current);
    setOpenDropdown(name);
  };

  const handleDropdownLeave = () => {
    dropdownTimeout.current = setTimeout(() => {
      setOpenDropdown(null);
    }, 150);
  };

  const closeDropdown = () => {
    if (dropdownTimeout.current) clearTimeout(dropdownTimeout.current);
    setOpenDropdown(null);
  };

  const navItems: { to?: string; label: string; dropdown?: { to: string; label: string; icon: React.ElementType }[] }[] = [
    { to: '/', label: 'Home' },
    { to: '/ldn-seychelles', label: 'LDN in Seychelles' },
    {
      label: 'Geoportal',
      dropdown: [
        { to: '/geoportail', label: 'Map', icon: Map },
        { to: '/apercu', label: 'Overview', icon: Eye },
      ],
    },
    {
      label: 'Dashboard',
      dropdown: [
        { to: '/dashboard-seychelles', label: 'Seychelles LDN Dashboard', icon: BarChart3 },
        { to: '/prais-dashboard', label: 'PRAIS Dashboard for Seychelles', icon: LayoutDashboard },
      ],
    },
    { to: '/success-stories', label: 'Success Stories' },
    { to: '/resources', label: 'Resources' },
    { to: '/admin/connexion', label: 'Connection' },
  ];

  return (
    <>
      {/* Floating Pill Navbar */}
      <nav
        className={`fixed top-5 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 ${
          visible ? 'translate-y-0' : '-translate-y-[120px]'
        }`}
      >
        <div className="flex items-center gap-1 bg-ivory/80 backdrop-blur-xl border border-wheat/60 rounded-full px-2 py-1.5 shadow-[0_8px_40px_-12px_rgba(27,107,94,0.1)]">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 px-4 py-2">
            <span className="font-serif text-xl font-semibold text-ocean tracking-wider">UMBRELLA</span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-0.5">
            {navItems.map((item) => {
              if (item.dropdown) {
                const isActive = item.dropdown.some((d) => location.pathname === d.to);
                const isOpen = openDropdown === item.label;
                return (
                  <div
                    key={item.label}
                    className="relative"
                    onMouseEnter={() => handleDropdownEnter(item.label)}
                    onMouseLeave={handleDropdownLeave}
                  >
                    <button
                      onClick={() => setOpenDropdown(isOpen ? null : item.label)}
                      className={`flex items-center gap-1 text-xs font-medium px-3 py-2 tracking-wide transition-colors ${
                        isActive ? 'text-ocean' : 'text-bark/70 hover:text-ocean'
                      }`}
                    >
                      {item.label}
                      <ChevronDown
                        size={12}
                        className={`transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                      />
                    </button>
                    {isOpen && (
                      <div
                        className="absolute top-full left-0 mt-1 w-60 bg-ivory/95 backdrop-blur-xl border border-wheat/60 rounded-2xl py-2 shadow-[0_16px_48px_-12px_rgba(27,107,94,0.15)]"
                        onMouseEnter={() => handleDropdownEnter(item.label)}
                        onMouseLeave={handleDropdownLeave}
                      >
                        {item.dropdown.map((sub) => {
                          const SubIcon = sub.icon;
                          return (
                            <Link
                              key={sub.to}
                              to={sub.to}
                              onClick={closeDropdown}
                              className={`flex items-center gap-3 px-5 py-2.5 text-sm transition-colors ${
                                location.pathname === sub.to
                                  ? 'text-ocean bg-ocean/5'
                                  : 'text-bark/70 hover:text-ocean hover:bg-sand/30'
                              }`}
                            >
                              <SubIcon size={16} strokeWidth={1.5} />
                              {sub.label}
                            </Link>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={item.to}
                  to={item.to!}
                  className={`nav-link relative text-xs font-medium px-3 py-2 tracking-wide transition-colors ${
                    location.pathname === item.to
                      ? 'text-ocean'
                      : 'text-bark/70 hover:text-ocean'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(true)}
            className="lg:hidden flex items-center justify-center w-10 h-10 rounded-full hover:bg-sand/50 transition-colors"
            aria-label="Menu"
          >
            <Menu size={20} className="text-bark" />
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-40 bg-ivory/98 backdrop-blur-xl flex flex-col items-center justify-center transition-opacity duration-500 lg:hidden overflow-y-auto py-20 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <button
          onClick={() => setIsOpen(false)}
          className="absolute top-8 right-8 w-12 h-12 flex items-center justify-center rounded-full border border-wheat/60 hover:bg-sand/30 transition-colors z-10"
        >
          <X size={22} className="text-bark" />
        </button>

        <div className="flex flex-col items-center gap-4 w-full max-w-xs">
          {navItems.map((item) => {
            if (item.dropdown) {
              return (
                <div key={item.label} className="w-full">
                  <button
                    onClick={() =>
                      setOpenDropdown(openDropdown === item.label ? null : item.label)
                    }
                    className="flex items-center gap-2 font-serif text-2xl text-bark hover:text-ocean transition-colors w-full text-center justify-center"
                  >
                    {item.label}
                    <ChevronDown
                      size={18}
                      className={`transition-transform duration-200 ${
                        openDropdown === item.label ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {openDropdown === item.label && (
                    <div className="flex flex-col items-center gap-2 mt-2 ml-4">
                      {item.dropdown.map((sub) => {
                        const SubIcon = sub.icon;
                        return (
                          <Link
                            key={sub.to}
                            to={sub.to}
                            onClick={() => setIsOpen(false)}
                            className={`flex items-center gap-2 text-lg transition-colors ${
                              location.pathname === sub.to
                                ? 'text-ocean'
                                : 'text-bark/60 hover:text-ocean'
                            }`}
                          >
                            <SubIcon size={16} strokeWidth={1.5} />
                            {sub.label}
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={item.to}
                to={item.to!}
                onClick={() => setIsOpen(false)}
                className={`font-serif text-2xl transition-colors ${
                  location.pathname === item.to ? 'text-ocean' : 'text-bark hover:text-ocean'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      </div>
    </>
  );
}