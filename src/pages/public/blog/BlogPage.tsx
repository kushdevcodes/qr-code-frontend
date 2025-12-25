import { useParams } from "react-router-dom";
import Navbar from "../../../components/common/Navbar";
import BlogDetails from "../../../components/blog/BlogDetails";
import Footer from "../../../components/common/Footer";
import ReadyToGetStarted from "../../../components/home/ReadyToGetStarted";

const BlogPage = () => {
    const { slug } = useParams();

    return (
        <div className="bg-gradient-to-r from-blue-200 to-pink-200 p-4 md:p-8 min-h-screen w-full">
            <Navbar />
            <BlogDetails slug={slug} />
            <ReadyToGetStarted />
            <Footer />
        </div>
    );
};

export default BlogPage;
