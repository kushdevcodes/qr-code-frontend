import { Helmet } from "react-helmet-async";
import BlogsListPage from "../../../components/blog/BlogsListPage";
import Footer from "../../../components/common/Footer";
import Navbar from "../../../components/common/Navbar";

const Blog = () => {

  return (
    <div className="bg-gradient-to-r from-blue-200 to-pink-200 p-4 md:p-8 min-h-screen w-full">
      <Helmet>
        <title>QR's Only Blog</title>
        <meta name="description" content="Edit the name, data, colors, pattern and many more options of your QR code" />
      </Helmet>
      <Navbar />
      <BlogsListPage />
      <Footer />
    </div>
  );
};

export default Blog;
