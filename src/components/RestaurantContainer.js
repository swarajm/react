import { useState, useEffect } from "react";
import { resList } from "../utils/mockData";
import RestaurantCard from "./RestaurantCard";
import Shimmer from "./Shimmer";

const RestaurantContainer = () => {
  const [resxList, setResxList] = useState([]);
  const [filteredList, setFilteredList] = useState([]);

  const fetchData = async () => {
    const data = await fetch(
      "https://www.swiggy.com/dapi/restaurants/list/v5?lat=18.6574421&lng=73.80073399999999&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING",
    );
    const json = await data.json();
    console.log(json);
    console.log(
      json.data.cards[1].card.card.gridElements.infoWithStyle.restaurants,
    );
    setResxList(
      json?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle
        ?.restaurants,
    );
    setFilteredList(
      json?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle
        ?.restaurants,
    );
  };
  useEffect(() => {
    console.log(" useeffect called");
    fetchData();
  }, []);

  // if (resxList.length === 0) {
  //   return <Shimmer />;
  // }

  return filteredList.length === 0 ? (
    <Shimmer />
  ) : (
    <div>
      <div className="search">
        <label name="search-res">Search</label>
        <input
          id="search-res"
          type="search"
          onChange={(event) => {
            const zz = resxList.filter(
              (item) =>
                item?.info?.name
                  ?.toLowerCase()
                  .indexOf(event.target.value.toLowerCase()) > -1,
            );
            setFilteredList(zz);
          }}
        />
      </div>

      <div className="res-container">
        {filteredList.map((restaurants) => (
          <RestaurantCard key={restaurants?.info?.id} {...restaurants} />
        ))}
      </div>
    </div>
  );
};
export default RestaurantContainer;
