import Footer from "../../../components/common/Footer"
import Navbar from "../../../components/common/Navbar"
import ContactForm from "../../../components/contact/ContactForm"

const ContactUs = () => {
  return (
    <div className="bg-gradient-to-r from-blue-200 to-pink-200 p-4 md:p-8 min-h-screen w-full">
        <Navbar />
        <ContactForm />
        <Footer />
    </div>
  )
}

export default ContactUs