import React from "react";
import "./Latest.css";
import Heading from "../shared/Heading";
import ImgCard from "../shared/ImgCard";
import { latest } from "../../data/latest";
const Latest = () => {
  return (
    <>
      <section className="latest">
        <div className="latests">
          <Heading whiteText="Latest" pinkText="Projects" />
        </div>

        <div className="latest-containers">
          {latest.map((item, index) => {
            return (
              <>
                <ImgCard key={index} image={item.image}></ImgCard>
              </>
            );
          })}
        </div>
      </section>
    </>
  );
};

export default Latest;
