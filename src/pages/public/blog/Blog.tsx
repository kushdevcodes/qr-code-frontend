import { Helmet } from "react-helmet-async";
import BlogsListPage from "../../../components/blog/BlogsListPage";
import Footer from "../../../components/common/Footer";
import Navbar from "../../../components/common/Navbar";

const Blog = () => {

  return (
    <div className="bg-gradient-to-r from-blue-200 to-pink-200 p-4 md:p-8 min-h-screen w-full">
      <Helmet>
        {/* Primary Meta Tags */}
        <title>QR's Only Blog - Tips, Updates & QR Code Best Practices</title>
        <meta
          name="description"
          content="Explore QR's Only blog for tutorials, updates, and best practices on QR code customization, design, security, analytics, and business use cases."
        />

        {/* Keywords */}
        <meta
          name="keywords"
          content="QR code blog, QR code generator tips, QR code customization, QR code tutorials, QR analytics, QR code for business, dynamic QR code blog"
        />

        {/* Open Graph (Facebook, LinkedIn) */}
        <meta property="og:title" content="QR's Only Blog - Tutorials & Best Practices" />
        <meta
          property="og:description"
          content="Read our latest blogs on QR code creation, design strategies, analytics, branding, and more."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://qrsonly.com/blog" />
        <meta property="og:image" content="https://qrsonly.com/main-logo-small.png" />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="QR's Only Blog - Tutorials & Best Practices" />
        <meta
          name="twitter:description"
          content="Latest blogs on QR code creation, design, and business use cases."
        />
        <meta name="twitter:image" content="https://qrsonly.com/main-logo-small.png" />

        {/* Canonical URL */}
        <link rel="canonical" href="https://qrsonly.com/blog" />
      </Helmet>
      <Navbar />
      <BlogsListPage />
      <Footer />
    </div>
  );
};

export default Blog;
