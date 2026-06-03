import { useEffect } from "react";
const fetchRestaurantData = async () => {
  const data = await fetch(
    "https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=18.6574421&lng=73.80073399999999&restaurantId=568722&catalog_qa=undefined&submitAction=ENTER",
  );
  // const data = await fetch(
  //   "https://www.swiggy.com/dapi/restaurants/list/v5?lat=18.6574421&lng=73.80073399999999&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING",
  // );
  console.log(data.json());
  const json = await data?.json();

  console.log(json);
};

const RestaurantMenu = () => {
  useEffect(() => {
    fetchRestaurantData();
  }, []);

  return (
    <div className="restaurant-menu">
      <h1>Name of the restaurant</h1>
      <h3>Menu</h3>
      <ul>
        <li>Biryani</li>
        <li>Salad</li>
        <li>Tandoori</li>
        <li>Tea</li>
      </ul>
    </div>
  );
};

export default RestaurantMenu;
