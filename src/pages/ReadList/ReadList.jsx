import { useEffect, useState } from "react";
import { useLoaderData } from "react-router";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import "react-tabs/style/react-tabs.css";
import { getStoredbook } from "../../Utility/addToDb";
import Book from "../Book/Book";
import { getStoredWishList } from "../../Utility/addToWishList";

const ReadList = () => {
  // future used dataBase
  const [readList, setReadList] = useState([]);
  const [wishList, setWishList] = useState([]);
  const [sort, setSort] = useState("");

  const data = useLoaderData();
  // console.log(data);

  // ReadList
  useEffect(() => {
    const storedBookData = getStoredbook();
    // console.log(storedBookData);string data from local store
    const convertedStoredBook = storedBookData.map((id) => parseInt(id));
    const myReadList = data.filter((book) =>
      convertedStoredBook.includes(book.bookId),
    );
    setReadList(myReadList);
  }, []);

  // WishList
  useEffect(() => {
    const storeWishListData = getStoredWishList();
    const convertedStoredWishList = storeWishListData.map((id) => parseInt(id));
    const myWishList = data.filter((book) =>
      convertedStoredWishList.includes(book.bookId),
    );
    setWishList(myWishList);
  }, []);

  // Sorting
  const handleSort = (type) => {
    setSort(type);
    if (type === "pages") {
      const sortedByPage = [...readList].sort(
        (a, b) => b.totalPages - a.totalPages,
      );
      setReadList(sortedByPage);
    }
    if (type === "ratings") {
      const sortedByRatings = [...readList].sort((a, b) => b.rating - a.rating);
      setReadList(sortedByRatings);
    }
    if (type === "publisingYear") {
      const sortedByYear = [...readList].sort(
        (a, b) => a.yearOfPublishing - b.yearOfPublishing,
      );
      setReadList(sortedByYear);
    }
  };

  return (
    <div>
      <title>Book Nest - Listed books</title>
      <details className="dropdown mb-2">
        <summary className="btn m-1">Sort By : {sort ? sort : ""} </summary>
        <ul className="menu dropdown-content bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
          <li onClick={() => handleSort("pages")}>
            <a>Pages</a>
          </li>
          <li onClick={() => handleSort("ratings")}>
            <a>Ratings</a>
          </li>
          <li onClick={() => handleSort("publisingYear")}>
            <a>Published Year</a>
          </li>
        </ul>
      </details>
      <Tabs>
        <TabList>
          <Tab>ReadList</Tab>
          <Tab>My WishList</Tab>
        </TabList>

        <TabPanel>
          <h2 className="text-2xl font-semibold mb-5">
            Book I Read:{" "}
            <span className="text-green-500  text-3xl"> {readList.length}</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3  lg:grid-cols-5 gap-5">
            {readList.map((book) => (
              <Book key={book.bookId} singleBook={book}></Book>
            ))}
          </div>
        </TabPanel>
        <TabPanel>
          <h2 className="text-2xl font-semibold mb-5">
            My WishList:{" "}
            <span className="text-green-500  text-3xl"> {wishList.length}</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3  lg:grid-cols-5 gap-5">
            {wishList.map((book) => (
              <Book key={book.bookId} singleBook={book}></Book>
            ))}
          </div>
        </TabPanel>
      </Tabs>
    </div>
  );
};

export default ReadList;
