import { useState } from "react";
import { LOGO_URL } from "../utils/constants";
import { Link } from "react-router";
const HeaderComponent = () => {
  const [btnName, setBtnName] = useState("login");
  console.log("Header Called");
  return (
    <div className="header">
      <img className="logo" alt="logo" src={LOGO_URL} />
      <ul className="nav-items">
        <li className="items">
          <Link to="/">Home</Link>
        </li>
        <li className="items">
          <Link to="/about">About Us</Link>
        </li>
        <li className="items">Cart</li>
        <button
          onClick={() => {
            console.log(btnName);
            return btnName === "login"
              ? setBtnName("logout")
              : setBtnName("login");
          }}
        >
          {btnName}
        </button>
      </ul>
    </div>
  );
};
export default HeaderComponent;
