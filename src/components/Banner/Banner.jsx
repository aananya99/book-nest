import { Link } from "react-router";
import bookImg from "../../assets/books.jpg";

const Banner = () => {
  return (
    <div className="bg-background flex flex-col md:flex-row justify-around gap-5 items-center p-16">
      <div className="space-y-3">
        <h1 className=" text-3xl md:text-5xl font-semibold">
          Books To Fresnen Up Your <span className="text-green">Bookshelf</span>
        </h1>
        <button className="btn bg-brightFern text-white mt-5 hover:bg-green"><Link to='/readList'>View the List</Link></button>
      </div>
      <div>
        <figure>
          <img  src={bookImg} alt="" />
        </figure>
      </div>
    </div>
  );
};

export default Banner;
