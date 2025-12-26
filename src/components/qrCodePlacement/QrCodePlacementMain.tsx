const placements = [
  "Business Cards",
  "Flyers",
  "Brochures",
  "Stickers & Labels",
  "Product Packaging",
  "Food Packaging",
  "Banners",
  "Clothes",
  "Displays",
  "Magazines & Newspapers",
  "Posters",
  "Stationery",
  "Table Tents",
  "Tickets",
  "Storefronts",
  "Giveaways",
  "Social Networks",
  "Billboards",
  "Catalogs",
  "Books & eMagazines",
  "Infographics",
  "TV Commercials",
  "Menus",
  "Video Games",
  "Cinema Advertisements",
  "Web Banners",
  "Art",
  "Badges",
  "Bottles & Cans",
  "Vehicles",
  "Websites",
  "Emails",
  "Digital Signage",
  "Street Signs",
  "Board Games",
];

const QrCodePlacementMain = () => {
  return (
    <div className="flex flex-col mt-4 md:mt-8 gap-4 md:gap-8">

      {/* Header */}
      <div className="bg-[#F5F5F5]/80 p-4 md:p-8 rounded-2xl flex flex-col items-center text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800">
          QR Code Placements
        </h1>
        <p className="text-lg font-medium text-gray-700 mt-4 max-w-3xl">
          Discover where to place QR codes across physical and digital touchpoints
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
          {placements.map((title) => (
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

export default QrCodePlacementMain;
