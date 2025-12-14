import Footer from "../../../components/common/Footer";
import Navbar from "../../../components/common/Navbar";
import PricingForm from "../../../components/pricing/PricingForm";
import { Helmet } from "react-helmet-async";

const Pricing = () => {
  return (
    <div className="bg-gradient-to-r from-blue-200 to-pink-200 p-4 md:p-8 min-h-screen w-full">
      <Helmet>
        <title>Pricing - QR's Only | Affordable QR Code Plans</title>

        <meta
          name="description"
          content="See pricing plans for QR's Only. Create unlimited QR codes, dynamic QR codes, analytics tracking, custom branding, and more at affordable prices."
        />

        <meta
          name="keywords"
          content="QR code pricing, QR generator plans, dynamic QR code pricing, QR analytics pricing, QR subscription"
        />

        <meta name="robots" content="index, follow" />

        <link rel="canonical" href="https://qrsonly.com/pricing" />

        <meta property="og:title" content="QR's Only Pricing - Affordable QR Code Plans" />
        <meta
          property="og:description"
          content="Choose the best QR code plan for your needs. Dynamic QR codes, analytics, unlimited scans, custom branding options."
        />
        <meta property="og:url" content="https://qrsonly.com/pricing" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://qrsonly.com/main-logo-small.png" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="QR's Only Pricing - Affordable QR Code Plans" />
        <meta name="twitter:description" content="Pick the perfect QR code plan with dynamic features and analytics." />
        <meta name="twitter:image" content="https://qrsonly.com/main-logo-small.png" />
      </Helmet>
      <Navbar />
      <PricingForm />
      <Footer />
    </div>
  )
}

export default Pricing