import React from "react";
import Buttons from "./Buttons";

const Card = (props) => {
    console.log(props)
  return (
    <>
      <div className="card">
        <li className="sociall-icons">
          <i className="fa-solid fa-code"></i>
        </li>
        <h2>{props.heading}</h2>
        <p>{props.para}</p>
        <Buttons buttons={props.linkText}>
        
        </Buttons>
      </div>
    </>
  );
};

export default Card;
