import { Link } from "react-router-dom";

const NotFoundPage = () => {
  return (
    <section className="bg-white  pt-6 pb-8 py-[50px]">
      <div className="container mx-auto px-4">
        <div className="max-w-md mx-auto text-center">
          <span className="block text-7xl font-bold text-primary mb-4">
            404
          </span>

          <h1 className="text-2xl font-semibold mb-3">
            Page Not Found
          </h1>

          <p className="text-gray-600 mb-8">
            Sorry, the page you're looking for doesn't exist or may have been
            moved.
          </p>

          <Link
            to="/"
            className="inline-block bg-primary text-white border border-primary hover:bg-transparent hover:text-primary py-2 px-6 rounded-full"
          >
            Go Back Home
          </Link>
        </div>
      </div>
    </section>
  )
}

export default NotFoundPage