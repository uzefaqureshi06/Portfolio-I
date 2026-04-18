import React from "react";

const Heading = (props) => {
  return (
    <>
      <h1>
        {props.whiteText}{" "}
        <span style={{ color: "rgb(196, 30, 160)", wordSpacing: "12%" }}>
          {props.pinkText}
        </span>
      </h1>
    </>
  );
};

export default Heading;
