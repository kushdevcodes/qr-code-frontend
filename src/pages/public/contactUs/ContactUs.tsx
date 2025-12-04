import Footer from "../../../components/common/Footer";
import Navbar from "../../../components/common/Navbar";
import ContactForm from "../../../components/contact/ContactForm";
import { Helmet } from "react-helmet-async";

const ContactUs = () => {
  return (
    <div className="bg-gradient-to-r from-blue-200 to-pink-200 p-4 md:p-8 min-h-screen w-full">
      <Helmet>
        <title>Contact Us - QR's Only | Get Support & Assistance</title>

        <meta
          name="description"
          content="Need help with QR codes, subscriptions, or your account? Contact QR's Only for fast support. We're here to assist you with setup, billing, and more."
        />

        <meta
          name="keywords"
          content="contact QR's Only, QR code support, QR generator help, QR customer service, contact support"
        />

        {/* Allow indexing */}
        <meta name="robots" content="index, follow" />

        {/* Canonical URL */}
        <link rel="canonical" href="https://qrsonly.com/contact-us" />

        {/* Open Graph */}
        <meta property="og:title" content="Contact Us - QR's Only" />
        <meta
          property="og:description"
          content="Reach out to QR's Only for support with QR code generation, subscriptions, and technical issues."
        />
        <meta property="og:url" content="https://qrsonly.com/contact-us" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://qrsonly.com/main-logo-small.png" />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Contact Us - QR's Only" />
        <meta name="twitter:description" content="Get support and assistance from the QR's Only team." />
        <meta name="twitter:image" content="https://qrsonly.com/main-logo-small.png" />
      </Helmet>
      <Navbar />
      <ContactForm />
      <Footer />
    </div>
  )
}

export default ContactUs