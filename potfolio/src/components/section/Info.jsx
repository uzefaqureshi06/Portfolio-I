import React from 'react'
import Buttons from '../shared/Buttons'

const Info = () => {
  return (
    <>
         <div>
          <h3>Hello, It's Me</h3>
          <h1>
            Uzefa <span>Qureshi</span>
          </h1>
          <h2>
            And I'm a
            <span style={{ color: "rgb(196, 30, 160)", wordSpacing: "12%" }}>
              {" "}
              Frontened Developer
            </span>
          </h2>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Iusto, rem
            aliquid quidem commodi voluptas
            <br />
            quibusdam illo eos deleniti id illum, culpa cumque voluptatem{" "}
          </p>
          <br />
          <ul className="social-icons">
            <li className="social-icon">
              <i className="fab fa-instagram"></i>
            </li>
            <li className="social-icon">
              <i className="fab fa-facebook"></i>
            </li>
            <li className="social-icon">
              <i className="fab fa-twitter"></i>
            </li>
            <li className="social-icon">
              <i className="fab fa-linkedin"></i>
            </li>
          </ul>

          <br />
          <Buttons buttons="Download CV"></Buttons>
        </div>
    </>
  )
}

export default Info