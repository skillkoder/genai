import { useEffect, useRef, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ChevronDown, Menu, Phone, X } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { courseList } from '../data/courses';

export default function Navbar({ onOpenLeadModal }) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setDropdownOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const closeAll = () => {
    setDropdownOpen(false);
    setMobileOpen(false);
  };

  return (
    <>
      <div className="topbar">
        <div className="container topbar-inner">
          <span>
            Next Live Batch: <strong>{siteConfig.nextBatch.date}</strong> · Only{' '}
            <strong>{siteConfig.nextBatch.seatsLeft} seats left</strong> (Hyderabad &amp; Online)
          </span>
          <button
            type="button"
            className="topbar-link"
            onClick={() =>
              onOpenLeadModal({
                title: 'Reserve Free Live Demo Seat',
                ctaLabel: 'Claim Free Seat',
              })
            }
          >
            Book Free Demo →
          </button>
        </div>
      </div>

      <header className="navbar">
        <div className="container nav-inner">
          <Link to="/" className="brand" onClick={closeAll} aria-label="SkillKoder Home">
            <img
              src="/images/skillkoder-logo.png"
              alt="SkillKoder"
              className="brand-logo"
              height="38"
            />
          </Link>

          <nav className="nav-links" aria-label="Primary navigation">
            <div className="nav-dropdown" ref={dropdownRef}>
              <button
                type="button"
                className={`nav-link nav-dropdown-btn ${dropdownOpen ? 'active' : ''}`}
                aria-expanded={dropdownOpen}
                aria-haspopup="true"
                onClick={() => setDropdownOpen((prev) => !prev)}
              >
                Courses{' '}
                <ChevronDown
                  size={15}
                  style={{
                    transform: dropdownOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                    transition: 'transform 0.15s ease',
                  }}
                />
              </button>
              {dropdownOpen && (
                <div className="nav-dropdown-menu">
                  {courseList.map((course) => (
                    <Link
                      key={course.id}
                      to={course.slug}
                      className="nav-dropdown-item"
                      onClick={closeAll}
                    >
                      <strong>{course.navLabel}</strong>
                      <span>
                        {course.duration} · {course.feeDisplay}
                      </span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <NavLink to="/generative-ai-course-in-hyderabad" className="nav-link">
              GenAI Hyd
            </NavLink>
            <NavLink to="/data-science-course-in-hyderabad" className="nav-link">
              Data Science Hyd
            </NavLink>
            <NavLink to="/generative-ai-course-online" className="nav-link">
              Online Cohort
            </NavLink>
            <NavLink to="/placements-and-reviews" className="nav-link">
              Reviews
            </NavLink>
            <NavLink to="/blog" className="nav-link">
              Blog
            </NavLink>
          </nav>

          <div className="nav-cta">
            <a href={`tel:${siteConfig.phoneHref}`} className="btn btn-outline btn-sm">
              <Phone size={14} /> Call Now
            </a>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() =>
                onOpenLeadModal({
                  title: 'Book Your Free Demo Class',
                  ctaLabel: 'Book Free Demo',
                })
              }
            >
              Free Demo
            </button>
            <button
              type="button"
              className="mobile-toggle"
              aria-label="Toggle menu"
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        <div className={`mobile-menu ${mobileOpen ? 'open' : ''}`}>
          {courseList.map((course) => (
            <Link key={course.id} to={course.slug} className="nav-link" onClick={closeAll}>
              {course.shortTitle}
            </Link>
          ))}
          <Link to="/free-demo" className="nav-link" onClick={closeAll}>
            Free Demo Class
          </Link>
          <Link to="/placements-and-reviews" className="nav-link" onClick={closeAll}>
            Placements &amp; Reviews
          </Link>
          <Link to="/blog" className="nav-link" onClick={closeAll}>
            Guides &amp; Blog
          </Link>
        </div>
      </header>
    </>
  );
}
