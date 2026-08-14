import { Bounce, toast } from "react-toastify";

const getStoredWishList = () => {
  const storedWishList = localStorage.getItem("wishList");

  if (storedWishList) {
    const storedWishListData = JSON.parse(storedWishList);
    return storedWishListData;
  } else {
    return [];
  }
};

const addTowishList = (id) => {
  const storedWishListData = getStoredWishList();
  if (storedWishListData.includes(id)) {
    toast.error("This book is already in your WishList");
  } else {
    storedWishListData.push(id);
    const data = JSON.stringify(storedWishListData);
    localStorage.setItem("wishList", data);
    toast.success("❤ Book added to WishList!", {
      position: "top-right",
      autoClose: 2000,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "light",
      transition: Bounce,
    });
  }
};
export { addTowishList, getStoredWishList };
