const useCases = [
  "Restaurants",
  "Gym and Wellness",
  "Consumer Goods Packaged",
  "Nonprofit Organizations",
  "Retailers",
  "Software and Game Developers",
  "Editors",
  "Business Services",
  "Hotels and Resorts",
  "Government",
  "Educational Institutions",
  "Real Estate Agencies",
  "Medical Care and Doctors",
  "Tourism",
  "Personal Use",
  "Cities and Cultures",
  "Musicians and Artists",
  "Photographers and Videographers",
  "Repairs and Home Maintenance",
  "Financial and Insurance Companies",
  "Event Management",
  "Business Consultants",
  "Museums and Galleries",
  "Graphic Design Studios",
  "Consumer Electronics",
  "Public Transport",
  "Stadiums and Convention Centers",
  "Media and Entertainment",
  "Beverage Industry",
  "Airlines",
];

const QrCodeUseCasesMain = () => {
  return (
    <div className="flex flex-col mt-4 md:mt-8 gap-4 md:gap-8">

      {/* Header */}
      <div className="bg-[#F5F5F5]/80 p-4 md:p-8 rounded-2xl flex flex-col items-center text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800">
          QR Code Use Cases
        </h1>
        <p className="text-lg font-medium text-gray-700 mt-4 max-w-3xl">
          Discover how companies use QR codes
          to increase visibility, engagement, and conversions.
        </p>
      </div>

      {/* Grid */}
      <div className="">
        <div
          className="
            grid
            grid-cols-2
            sm:grid-cols-3
            md:grid-cols-4
            lg:grid-cols-5
            gap-4
            md:gap-6
          "
        >
          {useCases.map((title) => (
            <div
              key={title}
              className="
                bg-[#F5F5F5]/80 p-4 md:p-8 rounded-2xl
                flex
                flex-col
                items-center
                text-center
                hover:shadow-lg
                transition
              "
            >
                
              <div className="h-24 w-24 mb-4 bg-gray-100 rounded-lg flex items-center justify-center">
                <span className="text-gray-400 text-sm">Image</span>
              </div>

              <div className="font-semibold text-gray-800 text-sm md:text-base">
                {title}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default QrCodeUseCasesMain;
