import { CDN_URL } from "../utils/constants";
const RestaurantCard = (props) => {
  console.log(props);
  const {
    name,
    cloudinaryImageId,
    cuisines,
    avgRatingString,
    costForTwo,
    sla: { deliveryTime },
  } = props?.info;
  return (
    <div className="res-card">
      <img
        alt="res-img"
        className="res-img"
        src={CDN_URL + cloudinaryImageId}
      />
      <h3>{name}</h3>

      <h4>{cuisines.join(",")}</h4>
      <h4>{avgRatingString} stars</h4>
      <h4>{costForTwo}</h4>
      <h5>{deliveryTime} minutes</h5>
    </div>
  );
};

export default RestaurantCard;
