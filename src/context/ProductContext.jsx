import axios from "axios";
import React, { createContext, useEffect, useState } from "react";
import { getData } from "../api/ProductApi";

export const ProductDataContext = createContext();

const ProductContext = (props) => {
  const [ProductData, setProductData] = useState([]);

  const setData = async () => {
    const data = await getData();
    setProductData(data);
  };

  useEffect(function () {
    setData();
  }, []);
  return (
    <div>
      <ProductDataContext.Provider value={ProductData}>
        {props.children}
      </ProductDataContext.Provider>
    </div>
  );
};

export default ProductContext;
