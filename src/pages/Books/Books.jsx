import Book from "../Book/Book";

const Books = ({ data }) => {
  return (
    <div>
      <h2 className="text-3xl text-center p-6 text-BlackForest font-semibold">All Books</h2>
     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 p-4">
       {data.map((singleBook) => (
        <Book key={singleBook.bookId} singleBook={singleBook}></Book>
      ))}
     </div>
    </div>
  );
};

export default Books;
