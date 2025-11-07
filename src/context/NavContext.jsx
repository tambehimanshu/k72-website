import React, { createContext, useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

export const NavbarContext = createContext();
 export const NavColorContext = createContext();

function NavProvider({ children }) {

  const [navColor,setNavColor]= useState('white');
  const [navOpen, setNavOpen] = useState(false);

  const locate = useLocation().pathname

  useEffect(()=>{
    if(locate ==='/' || locate ==='/agence'){
      setNavColor('black')
    }
    else{
      setNavColor('white')
    }
  },[locate])

  return (
    <NavbarContext.Provider value={{ navOpen, setNavOpen }}>
      <NavColorContext.Provider value={{ navColor, setNavColor }}>
        {children}
      </NavColorContext.Provider>
    </NavbarContext.Provider>
  );
}

export default NavProvider;
