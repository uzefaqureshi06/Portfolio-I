import React from 'react'

const ImgCard = (props) => {
  return (
    <>
         <div className="cards">
            <img
              src={props.image}
              alt=""
            />
          </div>

    </>
  )
}

export default ImgCard