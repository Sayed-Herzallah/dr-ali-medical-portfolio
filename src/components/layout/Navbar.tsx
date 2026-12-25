import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { name: 'الرئيسية', href: '#hero' },
  { name: 'نبذة عني', href: '#about' },
  { name: 'التخصصات', href: '#services' },
  { name: 'الحالات الصحية', href: '#conditions' },
  { name: 'المؤهلات', href: '#qualifications' },
  { name: 'التوعية الطبية', href: '#articles' },
  { name: 'نصائح صحية', href: '#health-tips' },
  { name: 'التواصل', href: '#contact' },
];

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeHref, setActiveHref] = useState(() => {
    const currentHref = window.location.hash;
    return NAV_LINKS.some((link) => link.href === currentHref) ? currentHref : '#hero';
  });

  // Handle body overflow when menu is open/closed
  useEffect(() => {
    const body = document.body;
    if (!isOpen) return;

    const previousOverflow = body.style.overflow;
    body.style.overflow = 'hidden';

    return () => {
      body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  useEffect(() => {
    const updateActiveLink = () => {
      const activationLine = window.innerHeight * 0.35;
      const visibleSection = [...NAV_LINKS].reverse().find(({ href }) => {
        const section = document.getElementById(href.slice(1));
        if (!section) return false;
        const bounds = section.getBoundingClientRect();
        return bounds.top <= activationLine && bounds.bottom > activationLine;
      });

      if (visibleSection) {
        setActiveHref(visibleSection.href);
      } else if (window.scrollY < 80) {
        setActiveHref('#hero');
      }
    };

    const updateFromHash = () => {
      const currentHref = window.location.hash;
      if (NAV_LINKS.some((link) => link.href === currentHref)) {
        setActiveHref(currentHref);
      } else {
        updateActiveLink();
      }
    };

    if (NAV_LINKS.some((link) => link.href === window.location.hash)) {
      setActiveHref(window.location.hash);
    } else {
      updateActiveLink();
    }

    window.addEventListener('scroll', updateActiveLink, { passive: true });
    window.addEventListener('resize', updateActiveLink);
    window.addEventListener('hashchange', updateFromHash);

    return () => {
      window.removeEventListener('scroll', updateActiveLink);
      window.removeEventListener('resize', updateActiveLink);
      window.removeEventListener('hashchange', updateFromHash);
    };
  }, []);

  return (
    <nav className="navbar" aria-label="الرئيسية">
      <div className="navbar-inner container">
        <a href="#" className="navbar-brand" onClick={(e) => e.preventDefault()}>
          <span>د. علي محمد علي</span>
        </a>

        <button
          className="menu-button"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
          aria-expanded={isOpen}
          aria-controls="primary-navigation"
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        <div
          id="primary-navigation"
          className={`navbar-links ${isOpen ? 'is-open' : ''}`}
          role="navigation"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={activeHref === link.href ? 'active' : ''}
              aria-current={activeHref === link.href ? 'location' : undefined}
              onClick={() => {
                setActiveHref(link.href);
                setIsOpen(false);
              }}
            >
              {link.name}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
};