import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { baseUrl } from "../../common/constant";

const BlogsListPage = () => {
    const [blogs, setBlogs] = useState([]);
    const [popular, setPopular] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchBlogs = async () => {
            try {
                const res = await fetch(`${baseUrl}/blog`);
                const data = await res.json();
                setBlogs(data);

                // For demo, we'll take top 3 as popular (later you can use views field)
                setPopular(data.slice(0, 3));
            } catch (error) {
                console.error("Error fetching blogs:", error);
            }
        };
        fetchBlogs();
    }, []);

    return (
        <div className="w-full mt-4 md:mt-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Left Panel - All Blogs */}
                <div className="md:col-span-2 bg-[#F5F5F5]/80 p-4 md:p-6 rounded-2xl">
                    <h2 className="text-4xl font-bold mb-8">All Blogs</h2>
                    {blogs.length === 0 ? (
                        <p>No blogs found</p>
                    ) : (
                        <ul className="space-y-8 pr-2">
                            {blogs.map((blog: any) => (
                                <button key={blog._id} className="flex w-full bg-white p-6 rounded-2xl flex-row gap-6 cursor-pointer" onClick={() => navigate(`/blog/${blog.slug}`)}>
                                    <img src={blog.coverImageUrl} className="h-44 w-auto rounded-lg" />
                                    <div className="flex flex-col justify-between items-start">
                                        <div className="flex flex-col items-start">
                                            <p className="text-2xl">{blog.title}</p>
                                            <p className="text-gray-600">{blog.description}</p>
                                        </div>
                                        <button>Read More</button>
                                    </div>
                                </button>
                            ))}
                        </ul>
                    )}
                </div>

                {/* Right Panel - Popular Posts */}
                <div className="hidden md:flex flex-col bg-[#F5F5F5]/80 p-8 rounded-2xl max-h-screen">
                    <h2 className="text-3xl font-bold mb-4">Popular Posts</h2>
                    {popular.length === 0 ? (
                        <p>No popular posts</p>
                    ) : (
                        <ul className="space-y-4 mt-3">
                            {popular.map((blog: any) => (
                                <li key={blog._id} className="flex w-full bg-white p-4 rounded-2xl flex-row gap-4 cursor-pointer" onClick={() => navigate(`/blog/${blog.slug}`)}>
                                    <img src={blog.coverImageUrl} className="h-22 w-auto rounded-lg" />
                                    <h3 className="text-lg font-medium">{blog.title}</h3>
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
