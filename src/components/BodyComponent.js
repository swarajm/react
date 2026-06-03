import { useState } from "react";

import { resList } from "../utils/mockData";
import RestaurantContainer from "./RestaurantContainer";

export const BodyComponent = () => {
  return (
    <div className="res-body">
      <RestaurantContainer />
    </div>
  );
};

export default BodyComponent;
