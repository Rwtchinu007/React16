import React, { useContext } from 'react'
import { ProductDataContext } from '../context/ProductContext'
import { Link } from 'react-router-dom'

const Products = () => {
    const ProductData = useContext(ProductDataContext)
    let renderData = 'Loading....' 
    if (ProductData.length>0){
        renderData =   ProductData.map((elem, idx) => {
        return (
          <Link target="_blank" className="product" to={`/products/${elem.id}`} key={idx}>
            <div>
              <img src={elem.image} alt="" />
              <h2>{elem.title}</h2>
            </div>
          </Link>
        );
      })
    }
  return (
    <div className="allproducts">
        {renderData }
    </div>
  )
}

export default Products