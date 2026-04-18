import React from "react";
import Buttons from "../shared/Buttons";
import Heading from "../shared/Heading";

const Info = () => {
  return (
    <>
      <div className="text">
        <Heading whiteText="About" pinkText="Me" />
        <h2>Frontend Developer!</h2>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit Lorem ipsum
          dolor sit, amet consectetur adipisicing elit. Quos eos reprehenderit
          quod, natus sint ut dolores nulla ex soluta voluptatum fuga. Fugit,
          aut eaque! Molestiae iure neque minus ea iusto.
        </p>

        <br />
        <Buttons buttons="Read More"></Buttons>
      </div>
    </>
  );
};

export default Info;
