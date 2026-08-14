import { FaRegStarHalfStroke } from "react-icons/fa6";
import { Link } from "react-router";
const Book = ({ singleBook }) => {
  // console.log(singleBook);
  const {
    bookId,
    bookName,
    image,
    rating,
    author,
    category,
    tags,
    yearOfPublishing,
    totalPages,
  } = singleBook;

  return (
    <Link to={`/bookDetails/${bookId}`}>
      <div className="card bg-base-100 w-full h-full shadow-sm hover:shadow-2xl active:scale-90">
        <figure className="p-4 bg-background">
          <img src={image} alt={bookName} className="md:h-50 h-80 w-60" />
        </figure>
        <div className="flex justify-center gap-10 mt-2 text-brightFern text-sm">
          {tags.map((tag, index) => (
            <p key={index}>{tag}</p>
          ))}
        </div>
        <div className="card-body">
          <h2 className="card-title">
            {bookName}
            <div className="badge bg-green text-white">
              {yearOfPublishing}
            </div>
          </h2>
          <p>
            Author: <span className="text-gray">{author}</span>{" "}
          </p>
          <div className="border border-dashed border-gray"></div>
          <div className="card-actions justify-evenly">
            <div className="badge text-gray ">{category}</div>
            <div className="badge text-gray">{totalPages} Pages</div>
            <div className="badge text-gray ">
              {rating}
              <FaRegStarHalfStroke className="text-brightFern" />
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default Book;
