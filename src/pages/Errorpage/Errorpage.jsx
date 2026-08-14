import { Link } from "react-router";
import errorImg from "../../assets/error.png";
const Errorpage = () => {
  return (
    <div className="min-h-screen mt-20 flex flex-col items-center text-center">
      <title>Error Page</title>

      <h2 className="text-3xl md:text-5xl text-BlackForest font-semibold">
        Page not found
      </h2>
      <img src={errorImg} alt="" className="w-50" />

      <button className="btn bg-brightFern text-white hover:bg-green">
        <Link to="/">Home</Link>
      </button>
    </div>
  );
};

export default Errorpage;
