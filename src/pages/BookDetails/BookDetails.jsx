import { useLoaderData, useParams } from "react-router";
import { addToStoredDB } from "../../Utility/addToDb";
import { addTowishList } from "../../Utility/addToWishList";
import { ToastContainer } from "react-toastify";
const BookDetails = () => {
  const { id } = useParams();
  const idBook = parseInt(id); //convert string to number
  const data = useLoaderData();
  const singleBook = data.find((book) => book.bookId === idBook);
  // console.log(singleBook);
  const {
    bookName,
    author,
    review,
    image,
    tags,
    totalPages,
    publisher,
    category,
    yearOfPublishing,
    rating,
  } = singleBook;

  const handleMarkAsRead = (id) => {
    // store with Id
    // where to store
    // array or collections
    // if book already exists then show a alert
    // if book not exist then push in the collection or array

    addToStoredDB(id);
  };
  const handleAddToWishList = (id) => {
    addTowishList(id);
  };
  return (
    <div className="hero bg-base-200 min-h-screen">
      <title>{bookName}</title>
      <ToastContainer />
      <div className="hero-content flex-col-reverse md:flex-row-reverse">
        <div className="flex-1 space-y-2">
          <h1 className="text-5xl font-bold text-BlackForest">{bookName}</h1>
          <p>By: {author}</p>
          <div className="border border-dashed border-gray"></div>
          <p className="text-lg text-BlackForest font-semibold">{category}</p>
          <div className="border border-dashed border-gray"></div>
          <p className="py-4 ">
            Review:<span className="text-gray"> {review}</span>{" "}
          </p>
          <div className="flex items-center gap-10">
            <p>Tag</p>
            {tags.map((tag, index) => (
              <p className="text-brightFern" key={index}>
                #{tag}
              </p>
            ))}
          </div>
          <div className="border border-dashed border-gray"></div>
          <div className="flex flex-col justify-center  gap-2">
            <div className="flex ">
              <p className="text-gray w-40">Number of pages:</p>
              <p className=" font-semibold">{totalPages}</p>
            </div>
            <div className="flex ">
              <p className="text-gray w-40">Publisher:</p>
              <p className=" font-semibold">{publisher}</p>
            </div>
            <div className="flex ">
              <p className="text-gray w-40 ">Year of Publishing:</p>
              <p className=" font-semibold">{yearOfPublishing}</p>
            </div>
            <div className="flex">
              <p className="text-gray w-40">Rating:</p>
              <p className=" font-semibold">{rating}</p>
            </div>
          </div>
          <div className="flex gap-5 mt-5">
            <button
              onClick={() => handleMarkAsRead(id)}
              className="btn border-2 border-green"
            >
              Mark as Read
            </button>
            <button
              onClick={() => handleAddToWishList(id)}
              className="btn bg-brightFern text-white hover:bg-green"
            >
              Add to WishList
            </button>
          </div>
        </div>
        <div className="flex-1">
          <figure className=" bg-gray-100 py-4">
            <img
              alt={bookName}
              src={image}
              className="h-100 w-100 rounded-lg shadow-2xl mx-auto"
            />
          </figure>
        </div>
      </div>
    </div>
  );
};

export default BookDetails;
