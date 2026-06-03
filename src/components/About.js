import User from "./User";
import UserClass from "./UserClass";
const About = () => {
  return (
    <div className="about">
      <h1>About us page</h1>
      {/* <User name={"Swaraj Mahajan Functional"} /> */}
      <UserClass name={"Swaraj Mahajan Class"} />
    </div>
  );
};

export default About;
