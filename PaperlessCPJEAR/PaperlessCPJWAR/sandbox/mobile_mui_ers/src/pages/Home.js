import React from "react";
import UserInfo from "../components/UserInfo";
import XREF from "../components/XREF";
import "./Home.css";

const propTypes = {};

const defaultProps = {};

const Home = props => {
  // console.log(props);

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        // backgroundColor: "#103859"
        backgroundColor: "white"
      }}
    >
      <div className="style">
        <UserInfo
          firstName={props.propsData.firstName}
          lastName={props.propsData.lastName}
          jobTitle={props.propsData.jobTitle}
        />

        <XREF
          propsData={props.propsData}
          handleChange={props.handleChange}
          handleKeyDown={props.handleKeyDown}
          handleSubmit={props.handleSubmit}
        />
      </div>
    </div>
  );
};

Home.propTypes = propTypes;
Home.defauHomeltProps = defaultProps;

export default Home;
