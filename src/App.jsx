import { useEffect, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingActions from './components/FloatingActions';
import LeadModal from './components/LeadModal';
import HomePage from './pages/HomePage';
import { courseList } from './data/courses';
import CoursePage from './pages/CoursePage';
import FreeDemoPage from './pages/FreeDemoPage';
import PlacementsPage from './pages/PlacementsPage';
import BlogPage from './pages/BlogPage';
import BlogPostPage from './pages/BlogPostPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  const [modalState, setModalState] = useState({
    open: false,
    title: '',
    course: undefined,
    ctaLabel: undefined,
  });

  const openLeadModal = (options = {}) => {
    setModalState({
      open: true,
      title: options.title || 'Download Syllabus & Book Free Demo',
      course: options.course,
      ctaLabel: options.ctaLabel,
    });
  };

  const closeLeadModal = () => {
    setModalState((prev) => ({ ...prev, open: false }));
  };

  return (
    <>
      <ScrollToTop />
      <Navbar onOpenLeadModal={openLeadModal} />
      <main>
        <Routes>
          <Route path="/" element={<HomePage onOpenLeadModal={openLeadModal} />} />
          {courseList.map((course) => (
            <Route
              key={course.id}
              path={course.slug}
              element={
                <CoursePage
                  courseKey={course.slug.slice(1)}
                  onOpenLeadModal={openLeadModal}
                />
              }
            />
          ))}
          <Route path="/free-demo" element={<FreeDemoPage />} />
          <Route
            path="/placements-and-reviews"
            element={<PlacementsPage onOpenLeadModal={openLeadModal} />}
          />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<BlogPostPage />} />
          <Route path="*" element={<HomePage onOpenLeadModal={openLeadModal} />} />
        </Routes>
      </main>
      <Footer />
      <FloatingActions onOpenLeadModal={openLeadModal} />
      <LeadModal
        open={modalState.open}
        onClose={closeLeadModal}
        title={modalState.title}
        course={modalState.course}
        ctaLabel={modalState.ctaLabel}
      />
    </>
  );
}
