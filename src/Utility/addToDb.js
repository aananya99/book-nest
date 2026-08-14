import { Flip, toast } from "react-toastify";

const getStoredbook = () => {
  const storedBookSTR = localStorage.getItem("readList");

  // data present
  if (storedBookSTR) {
    const storedBookData = JSON.parse(storedBookSTR);
    return storedBookData;
  }
  // not present
  else {
    return [];
  }
};

const addToStoredDB = (id) => {
  const storedBookData = getStoredbook();

  if (storedBookData.includes(id)) {
    toast.error("This book is already in your ReadList!");
  } else {
    storedBookData.push(id);
    const data = JSON.stringify(storedBookData);
    localStorage.setItem("readList", data);
    toast.success("Book added to ReadList!", {
      position: "top-right",
      autoClose: 2000,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "light",
      transition: Flip,
    });
  }
};
export { addToStoredDB, getStoredbook };
