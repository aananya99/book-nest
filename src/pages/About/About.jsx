import { FaBook } from "react-icons/fa";
import { FaSearch } from "react-icons/fa";
import { FaRegHeart } from "react-icons/fa";
import { Link } from "react-router";
const About = () => {
  return (
    <div className="flex flex-col justify-center items-center mt-5 p-2">
      <title>Book Nest- About</title>
      <h2 className="text-lg ">
        <span className="text-BlackForest font-semibold text-xl">
          {" "}
          Book Nest
        </span>{" "}
        is a simple online perform where readers can discover and explore books
        from different categories.
      </h2>
      <p className="font-semibold text-gray-700">
        Discover Books . Explore stories
      </p>
      <p className="text-gray-700">Find your next read</p>

      <div className="flex flex-col md:flex-row justify-between gap-10 mt-10">
        <div className="bg-background rounded-2xl p-5 ">
          <div className="flex items-center gap-2">
            <FaBook className="text-xl text-brightFern" />
            <h2 className="text-lg font-semibold">Discover Books</h2>
          </div>
          <p>
            Explore a collection of books and find something interesting to
            read,
          </p>
        </div>
        <div className="bg-background rounded-2xl p-5 ">
          <div className="flex items-center gap-2">
            {" "}
            <FaSearch className="text-xl text-brightFern" />{" "}
            <h2 className="text-lg font-semibold">Easy to Explore</h2>
          </div>
          <p>Browse books through a clean and simple interface.</p>
        </div>
        <div className="bg-background rounded-2xl p-5 ">
          <div className="flex items-center gap-2">
            {" "}
            <FaRegHeart className="text-xl text-brightFern" />{" "}
            <h2 className="text-lg font-semibold">For Book Lovers</h2>
          </div>
          <p>
            A simple place for readers to discover their next favorite book.
          </p>
        </div>
      </div>
      <button className="btn bg-brightFern text-white hover:bg-green my-13">
        <Link to="/">Explore Books</Link>
      </button>
    </div>
  );
};

export default About;
