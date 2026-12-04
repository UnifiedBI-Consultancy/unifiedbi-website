import { lazy, Suspense } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Layout } from "./components/Layout";

// Route-level code splitting — each page is a separate chunk loaded on demand.
const lazyNamed = (loader, name) =>
  lazy(() => loader().then((m) => ({ default: m[name] })));

const HomePage          = lazyNamed(() => import("./pages/HomePage"),          "HomePage");
const ServicesPage      = lazyNamed(() => import("./pages/ServicesPage"),      "ServicesPage");
const ServiceDetailPage = lazyNamed(() => import("./pages/ServiceDetailPage"), "ServiceDetailPage");
const SolutionsPage     = lazyNamed(() => import("./pages/SolutionsPage"),     "SolutionsPage");
const ProductsPage      = lazyNamed(() => import("./pages/ProductsPage"),      "ProductsPage");
const ProductDetailPage = lazyNamed(() => import("./pages/ProductDetailPage"), "ProductDetailPage");
const CaseStudiesPage   = lazyNamed(() => import("./pages/CaseStudiesPage"),   "CaseStudiesPage");
const CaseStudyDetail   = lazyNamed(() => import("./pages/CaseStudyDetail"),   "CaseStudyDetail");
const AboutPage         = lazyNamed(() => import("./pages/AboutPage"),         "AboutPage");
const ContactPage       = lazyNamed(() => import("./pages/ContactPage"),       "ContactPage");
const SecurityPage      = lazyNamed(() => import("./pages/SecurityPage"),      "SecurityPage");
const AdminDashboard    = lazyNamed(() => import("./pages/AdminDashboard"),    "AdminDashboard");
const PrivacyPage       = lazyNamed(() => import("./pages/PrivacyPage"),       "PrivacyPage");
const TermsPage         = lazyNamed(() => import("./pages/TermsPage"),         "TermsPage");
const BlogsPage         = lazyNamed(() => import("./pages/BlogsPage"),         "BlogsPage");
const BlogPostPage      = lazyNamed(() => import("./pages/BlogPostPage"),      "BlogPostPage");
const NotFoundPage      = lazyNamed(() => import("./pages/NotFoundPage"),      "NotFoundPage");

// Spinner shown while a page chunk loads — keeps the nav/footer stable.
function PageLoader() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="w-8 h-8 rounded-full border-2 border-brand-blue border-t-transparent animate-spin" />
    </div>
  );
}

const S = ({ children }) => (
  <Suspense fallback={<PageLoader />}>{children}</Suspense>
);

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index                element={<S><HomePage /></S>} />
          <Route path="services"      element={<S><ServicesPage /></S>} />
          <Route path="services/:id"  element={<S><ServiceDetailPage /></S>} />
          <Route path="solutions"     element={<S><SolutionsPage /></S>} />
          <Route path="products"      element={<S><ProductsPage /></S>} />
          <Route path="products/:id"  element={<S><ProductDetailPage /></S>} />
          <Route path="case-studies"     element={<S><CaseStudiesPage /></S>} />
          <Route path="case-studies/:id" element={<S><CaseStudyDetail /></S>} />
          <Route path="about"    element={<S><AboutPage /></S>} />
          <Route path="contact"  element={<S><ContactPage /></S>} />
          <Route path="security" element={<S><SecurityPage /></S>} />
          <Route path="admin"    element={<S><AdminDashboard /></S>} />
          <Route path="blog"     element={<S><BlogsPage /></S>} />
          <Route path="blog/:id" element={<S><BlogPostPage /></S>} />
          <Route path="privacy"  element={<S><PrivacyPage /></S>} />
          <Route path="terms"    element={<S><TermsPage /></S>} />
          <Route path="*"        element={<S><NotFoundPage /></S>} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
