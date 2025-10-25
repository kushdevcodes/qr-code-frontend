import BlogsListPage from "../../../components/blog/BlogsListPage";
import Navbar from "../../../components/common/Navbar";

const Blog = () => {

  return (
    <div className="bg-gradient-to-r from-blue-200 to-pink-200 p-4 md:p-8 min-h-screen w-full">
      <Navbar />
      <BlogsListPage />
    </div>
  );
};

export default Blog;
