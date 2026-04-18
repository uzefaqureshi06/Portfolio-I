import React from "react";
import Buttons from "../shared/Buttons";
import Card from "../shared/Card";
import { services } from "../../data/services";

const Cards = () => {
  return (
    <>
      <div className="services-container">
        {services.map((item, index) => {
          return (
            <>
              <Card
                key={index}
                heading={item.heading}
                para={item.para}
                linkText={item.linkText}
              ></Card>
            </>
          );
        })}
      </div>
    </>
  );
};

export default Cards;
