import "./styles/BlogStyles.css"
import React, { useEffect, useRef, useState } from "react";
import { baseUrl } from "../../common/constant";
import Skeleton from "../common/Skeletion";

interface Blog {
  title: string;
  description?: string;
  content: string;
  image?: string;
  coverImageUrl?: string;
  createdAt: string;
}

interface BlogDetailsProps {
  slug: string | undefined;
}

const BlogDetails: React.FC<BlogDetailsProps> = ({ slug }) => {
  const [blog, setBlog] = useState<Blog | null>(null);
  const [parsedContent, setParsedContent] = useState<string>("");
  const [headings, setHeadings] = useState<string[]>([]);
  const contentRef = useRef<HTMLDivElement>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const res = await fetch(`${baseUrl}/blog/${slug}`);
        if (!res.ok) throw new Error("Blog not found");
        const data = await res.json();
        setBlog(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchBlog();
  }, [slug]);

  useEffect(() => {
    if (blog?.content) {
      const parser = new DOMParser();
      const doc = parser.parseFromString(blog.content, "text/html");

      const h1Elements = Array.from(doc.querySelectorAll("h1"));
      const headingTexts = h1Elements.map((h1, idx) => {
        h1.setAttribute("id", `heading-${idx}`);
        return h1.textContent || `Heading ${idx + 1}`;
      });

      setHeadings(headingTexts);
      setParsedContent(doc.body.innerHTML); // store parsed HTML separately
    }
  }, [blog]);

  if (loading || !blog) return (
    <div className="flex flex-row gap-8">
      <div className="flex justify-center mx-auto w-full p-4 md:p-8 bg-[#F5F5F5]/80 rounded-2xl mt-4 md:mt-8">
        <div className="w-full md:w-2/3 space-y-6">

          {/* Title */}
          <Skeleton className="h-12 md:h-16 w-3/4 mx-auto" />

          {/* Cover image */}
          <Skeleton className="h-64 md:h-96 w-full rounded-xl" />

          {/* Content lines */}
          <div className="space-y-4">
            <Skeleton className="h-5 w-full" />
            <Skeleton className="h-5 w-11/12" />
            <Skeleton className="h-5 w-10/12" />
            <Skeleton className="h-5 w-full" />
            <Skeleton className="h-5 w-9/12" />
          </div>

        </div>
      </div>

      {/* Optional sidebar skeleton (if you re-enable TOC later) */}
      {/* 
      <div className="hidden md:flex flex-col w-1/3 p-8 bg-[#F5F5F5]/80 rounded-2xl mt-4 md:mt-8 space-y-4">
        <Skeleton className="h-8 w-1/2" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-5/6" />
        <Skeleton className="h-4 w-4/6" />
      </div>
      */}
    </div>
  )

  return (
    <div className="flex flex-row gap-8">
      <div className="flex justify-center mx-auto w-full p-4 md:p-8 bg-[#F5F5F5]/80 rounded-2xl mt-4 md:mt-8">
        <div className="w-full md:w-2/3">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-8 text-center justify-center">{blog.title}</h1>
          <img src={blog.coverImageUrl} />
          {blog.image && (
            <img src={blog.image} alt="Cover" className="mb-6 rounded-lg" />
          )}
          <div
            className="blog-content"
            dangerouslySetInnerHTML={{ __html: parsedContent }}
          />
        </div>
      </div>
      {/* <div className="mx-auto hidden md:flex flex-col w-1/3 p-8 bg-[#F5F5F5]/80 rounded-2xl mt-4 md:mt-8 max-h-[78vh]">
        <h2 className="text-4xl font-bold mb-4">Contents</h2>
        <ul className="space-y-2">
          {headings.map((heading, idx) => (
            <li
              key={idx}
              className="text-blue-600 cursor-pointer hover:underline"
              onClick={() => scrollToHeading(idx)}
            >
              {heading}
            </li>
          ))}
        </ul>
      </div> */}
    </div>
  );
};

export default BlogDetails;
