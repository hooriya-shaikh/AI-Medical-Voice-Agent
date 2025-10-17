"use client";

import React, { useState, useEffect, useContext } from "react";
import axios from "axios";
import { useUser } from "@clerk/nextjs";
import { UserDetailContext } from "@/context/UserDetailContext";

// JavaScript me type definitions hata di
// UsersDetail structure ke liye comment use kar sakte ho
// Example: 
// const userDetail = { name: "", email: "", credits: 0 };

function Provider({ children }) {
  const { user } = useUser();
  const [userDetail, setUserDetail] = useState();

  useEffect(() => {
    if (user) {
      CreateNewUser();
    }
  }, [user]);

  const CreateNewUser = async () => {
    try {
      const result = await axios.post("/api/users", {
        name: user?.firstName || "",
        email: user?.emailAddresses[0]?.emailAddress || "",
        credits: 0, // default value, update later
      });
      console.log(result.data);
      setUserDetail(result.data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <UserDetailContext.Provider value={{ userDetail,setUserDetail }}>
    {children}
    </UserDetailContext.Provider>);
}

export default Provider;