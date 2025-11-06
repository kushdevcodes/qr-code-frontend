import {
  BarChart2,
  Codesandbox,
  Layers,
  RefreshCw,
  FilePlus,
  Play,
} from "react-feather";

const features = [
  {
    title: "25+ QR Code Types",
    desc: "Generate QR codes for URLs, images, PDFs, social links, and much more.",
    icon: <Codesandbox className="w-8 h-8" />,
    span: "col-span-2 row-span-1",
    bg: "bg-blue-50",
  },
  {
    title: "Advanced Analytics",
    desc: "Track scans, locations, and engagement with in-depth analytics.",
    icon: <BarChart2 className="w-8 h-8" />,
    span: "col-span-1 row-span-1",
  },
  {
    title: "Dynamic QR Codes",
    desc: "Edit your QR code destination anytime without changing the code.",
    icon: <RefreshCw className="w-8 h-8" />,
    span: "col-span-1 row-span-1 md:row-span-2",
  },
  {
    title: "QR Code Branding",
    desc: "Add your logo, brand colors, and frames to stand out.",
    icon: <Layers className="w-8 h-8" />,
    span: "col-span-2 row-span-1",
  },
  {
    title: "QR Code Styling",
    desc: "Customize shape, gradient, background, and pattern.",
    icon: <Play className="w-8 h-8" />,
    span: "col-span-1 row-span-1",
  },
  {
    title: "Multiple File Formats",
    desc: "Download in PNG, SVG, EPS, and PDF formats for any use.",
    icon: <FilePlus className="w-8 h-8" />,
    span: "col-span-1 row-span-1",
  },
];

const Features = () => {
  return (
    <section className="p-4 md:p-8 bg-[#F5F5F5]/80 rounded-2xl mt-4 md:mt-8">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-800">
            Everything you need in one QR platform
          </h2>
          <p className="text-lg text-gray-600 mt-3">
            Powerful features built to scale your QR code experience.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-8 auto-rows-auto">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`${feature.span} bg-white rounded-2xl p-3 md:p-6 flex flex-col justify-between hover:shadow-lg transition-all duration-300 border-2 border-gray-300 hover:border-blue-600 cursor-pointer h-full`}
            >
              <div className="flex items-start gap-3">
                <div className="flex flex-col md:flex-row gap-2">
                  <div>
                    {feature.icon}
                  </div>

                  <h3 className="text-lg md:text-xl font-semibold text-gray-800 leading-snug">
                    {feature.title}
                  </h3>
                </div>

              </div>
              <p className="text-gray-600 text-sm md:text-base mt-3 leading-relaxed">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
