import React, { useContext } from "react";
import { ProductDataContext } from "../context/ProductContext";
import { useParams } from "react-router-dom";

const ProductDetails = () => {
  const ProductData = useContext(ProductDataContext);
  const { ProductId } = useParams();
  let selectedData = '';
  if(ProductData.length>0){
       selectedData = ProductData.find((elem) => elem.id == ProductId);
  }
  console.log(selectedData);

  return (
    <div>
      <div>
        <img src={selectedData.image} alt="" />
        <h2>{selectedData.title}</h2>
        <h5>{selectedData.price}</h5>
      </div>
    </div>
  );
};

export default ProductDetails;
