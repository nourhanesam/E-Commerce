import React from 'react'

function Productimges({product}) {
  return (
    <div>
       <div className="imgsitem">
                  <div className="bigimg">
                    <img id="big-img" src={product.images[0]} alt={product.title} />
                  </div>
      
                  <div className="smallimg">
                
                      {product.images.map((img, index) => {
                        return (    
                        <div      key={index} className="divsmimg">
                          <img
                      
                            src={img}
                            alt={product.title}
                            onClick={() => {
                              document.getElementById("big-img").src = img;
                            }}
                          />
                       </div>  );
                      })}
                    </div>
                 
                </div>
    </div>
  )
}

export default Productimges
