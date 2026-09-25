import { useLocation } from 'react-router-dom';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Features from './pages/Features';
import Pricing from './pages/Pricing';
import HowItWorks from './pages/HowItWorks';
import Demo from './pages/Demo';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';
import FrappeEducation from './pages/FrappeEducation';
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';
import Compare from './pages/Compare';
import { useDocumentTitle } from './hooks/useDocumentTitle';

export default function App() {
  const location = useLocation();
  useDocumentTitle(location.pathname);

  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/features" element={<Features />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/how-it-works" element={<HowItWorks />} />
        <Route path="/demo" element={<Demo />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/terms" element={<Terms />} />
          <Route path="/frappe-education" element={<FrappeEducation />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<BlogPost />} />
        <Route path="/compare" element={<Compare />} />
      </Routes>
    </Layout>
  );
}
