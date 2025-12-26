import Navbar from '../../../components/common/Navbar'
import Footer from '../../../components/common/Footer'
import QrCodeUseCasesMain from '../../../components/qrCodeUseCases/QrCodeUseCasesMain'

const QrCodeUseCases = () => {
  return (
    <div className="bg-gradient-to-r from-blue-200 to-pink-200 p-4 md:p-8 h-full w-full">
      <Navbar />
      <QrCodeUseCasesMain />
      <Footer />
    </div>
  )
}

export default QrCodeUseCases;