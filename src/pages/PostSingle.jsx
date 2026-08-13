import { useEffect, useState } from "react";
import { BlogSingle } from "../data/Blog";
import { useParams } from "react-router-dom";

const PostSingle = () => {
  const { id } = useParams();

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function getSinglePost() {
      try {
        const response = await BlogSingle(id);

        console.log("API Response:", response);

        // If BlogSingle returns an array
        if (Array.isArray(response)) {
          setData(response[0] || null);
        } else {
          // If BlogSingle returns an object
          setData(response || null);
        }
      } catch (err) {
        console.error(err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    getSinglePost();
  }, [id]);

  // Loading
  if (loading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <p className="text-lg text-gray-500">
          Loading post...
        </p>
      </div>
    );
  }

  // Error
  if (error) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <p className="text-lg text-red-500">
          Error loading post: {error}
        </p>
      </div>
    );
  }

  // No data
  if (!data) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <p className="text-lg text-gray-500">
          Post not found.
        </p>
      </div>
    );
  }

  return (
    <section className="bg-white py-12 md:py-16">
      <div className="mx-auto max-w-4xl px-5">

        {/* Category */}
        <span className="inline-block rounded-full bg-blue-100 px-4 py-2 text-sm font-medium text-blue-600">
          {data.category}
        </span>

        {/* Title */}
        <h1 className="mt-5 text-3xl font-bold leading-tight text-gray-900 sm:text-4xl md:text-5xl">
          {data.name}
        </h1>

        {/* Featured Image */}
        <div className="mt-10 w-full overflow-hidden rounded-2xl">
          <img
            src={data.img} style={{maxHeight:300}}
            alt={data.name}
            className="block h-[300px] w-full object-cover"
          />
        </div>

        {/* Description */}
        <div className="mt-10">
          <p className="text-lg leading-8 text-gray-700">
            {data.desc}
          </p>
        </div>

      </div>
    </section>
  );
};

export default PostSingle;