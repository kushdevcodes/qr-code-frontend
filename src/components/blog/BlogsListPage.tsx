import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { baseUrl } from "../../common/constant";
import { ArrowLeft, ArrowRight } from "react-feather";
import Skeleton from "../common/Skeletion";

const BlogsListPage = () => {
  const [blogs, setBlogs] = useState<any[]>([]);
  const [popular, setPopular] = useState<any[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const blogsPerPage = 12;
  const navigate = useNavigate();

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        setLoading(true);
        const res = await fetch(`${baseUrl}/blog`);
        const data = await res.json();
        setBlogs(data);
        setPopular(data.slice(0, 3));
      } catch (error) {
        console.error("Error fetching blogs:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchBlogs();
  }, []);

  // Pagination logic
  const indexOfLastBlog = currentPage * blogsPerPage;
  const indexOfFirstBlog = indexOfLastBlog - blogsPerPage;
  const currentBlogs = blogs.slice(indexOfFirstBlog, indexOfLastBlog);
  const totalPages = Math.ceil(blogs.length / blogsPerPage);

  const goToNextPage = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  const goToPreviousPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  // Skeleton loader for blogs
  const renderSkeletonGrid = () => (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {Array.from({ length: 12 }).map((_, i) => (
        <div
          key={i}
          className="bg-white rounded-2xl shadow border-2 border-gray-200 p-3 flex flex-col"
        >
          <Skeleton className="w-full h-44 rounded-xl mb-3" />
          <div className="flex flex-col justify-between flex-grow space-y-3">
            <Skeleton className="h-6 w-3/4" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
            <Skeleton className="h-4 w-2/3" />
            <div className="mt-auto">
              <Skeleton className="h-5 w-1/3" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div className="w-full mt-4 md:mt-8">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-8">
        {/* Left Panel - All Blogs */}
        <div className="md:col-span-4 lg:col-span-3 gap-8">
          <div className="bg-[#F5F5F5]/80 rounded-2xl p-4 md:p-8 ">
            <div className="text-4xl md:text-5xl font-bold text-gray-800">
              Blog
            </div>
            <div className="text-lg font-medium text-gray-800 mt-4">
              Unlock smarter QR Code usage with up-to-date tips, tricks, and industry news.
            </div>
          </div>

          <div className="bg-[#F5F5F5]/80 p-4 md:p-8 rounded-2xl transition-all mt-4 md:mt-8">
            {loading ? (
              renderSkeletonGrid()
            ) : currentBlogs.length === 0 ? (
              <p>No blogs found</p>
            ) : (
              <>
                {/* Blog Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                  {currentBlogs.map((blog) => (
                    <div
                      key={blog._id}
                      className="bg-white rounded-2xl shadow hover:shadow-lg transition-all cursor-pointer border-2 border-gray-300 hover:border-blue-600"
                      onClick={() => navigate(`/blog/${blog.slug}`)}
                    >
                      <img
                        src={blog.coverImageUrl}
                        alt={blog.title}
                        className="w-full h-44 object-cover rounded-t-2xl"
                      />
                      <div className="p-4 flex flex-col justify-between h-48">
                        <div>
                          <h3 className="text-xl font-semibold mb-2 line-clamp-2">
                            {blog.title}
                          </h3>
                          <p className="text-gray-600 text-sm line-clamp-3">
                            {blog.description}
                          </p>
                        </div>
                        <button className="flex items-start text-blue-600 font-medium mt-3">
                          <span>Read More</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Pagination Controls */}
                {totalPages > 1 && (
                  <div className="flex justify-end items-center gap-4 mt-8">
                    <button
                      onClick={goToPreviousPage}
                      disabled={currentPage === 1}
                      className="p-1 rounded-full border bg-white shadow disabled:opacity-50"
                    >
                      <ArrowLeft className="size-4" />
                    </button>

                    <span className="text-sm text-gray-600">
                      Page {currentPage} of {totalPages}
                    </span>

                    <button
                      onClick={goToNextPage}
                      disabled={currentPage === totalPages}
                      className="p-1 rounded-full border bg-white shadow disabled:opacity-50"
                    >
                      <ArrowRight className="size-4" />
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
        {/* Right Panel - Popular Posts */}
        <div className="hidden lg:flex flex-col bg-[#F5F5F5]/80 p-8 rounded-2xl max-h-screen">
          <h2 className="text-3xl font-bold mb-4 text-gray-800">Popular Posts</h2>

          {loading ? (
            <ul className="space-y-4 mt-3">
              {Array.from({ length: 3 }).map((_, i) => (
                <li
                  key={i}
                  className="flex w-full bg-white p-4 rounded-2xl flex-row gap-4 border-2 border-gray-200"
                >
                  <Skeleton className="h-20 w-20 rounded-lg" />
                  <div className="flex flex-col justify-center w-full space-y-2">
                    <Skeleton className="h-4 w-3/4" />
                    <Skeleton className="h-4 w-2/3" />
                  </div>
                </li>
              ))}
            </ul>
          ) : popular.length === 0 ? (
            <p>No popular posts</p>
          ) : (
            <ul className="space-y-4 mt-3">
              {popular.map((blog) => (
                <li
                  key={blog._id}
                  className="flex w-full bg-white p-4 rounded-2xl flex-row gap-4 cursor-pointer hover:shadow-md transition border-2 border-gray-300 hover:border-blue-600"
                  onClick={() => navigate(`/blog/${blog.slug}`)}
                >
                  <img
                    src={blog.coverImageUrl}
                    alt={blog.title}
                    className="h-20 w-20 object-cover rounded-lg"
                  />
                  <h3 className="text-md font-medium line-clamp-2">
                    {blog.title}
                  </h3>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};

export default BlogsListPage;
