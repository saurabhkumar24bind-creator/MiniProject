import React, { createContext, useState } from "react";
import { FullPropertyDetail } from "./FullPropertyDetail";
export const PropertyContext = createContext();

export function PropertyProvider({ children }) {



  const [properties, setProperties] = useState(FullPropertyDetail);
  const [added, setAdded] = useState(false)


  const addProperty = (newProperty) => {
    setProperties((prev) => [...prev, { id: prev.length + 1, ...newProperty }]);
    setAdded(true)
    setTimeout(() => {
      setAdded(false);
    }, 1000);
  };

  return (
    <PropertyContext.Provider value={{ properties, addProperty, added }}>
      {children}
    </PropertyContext.Provider>
  );
}