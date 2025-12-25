"use client";
import { Button } from "@mui/material";
import React, { useState } from "react";
import Cards from "../cards/page";
import meals from "../ArrCode/ArrCode";
import Navbar from "../_Component/Navbar/page";
export default function Header() {
  const allCategorys = ["All", ...new Set(meals.map((meal) => meal.title))];
  const [Food, setFood] = useState(meals);
  function filterCategory(btn) {
    if (btn == "All") {
      setFood(meals);
    } else {
      const newArr = meals.filter((meal) => meal.title == btn);
      setFood(newArr);
    }
  }
  function filterBySearch(word) {
    if (word !== "") {
      const newArr = meals.includes((item) => item.title == word);
      setFood(newArr);
    }
  }

  return (
    <>
      <Navbar filterBySearch={filterBySearch} />
      <div className="container w-[90%] m-auto mt-10">
        <div className=" text-center">
          <h1 className=" text-3xl text-[#1C3D5A] font-bold">Menu</h1>
          <div className=" w-[20%] h-2 bg-[#1C3D5A] m-auto mt-2 "></div>
        </div>
        <div className=" flex gap-3 justify-center mt-4">
          {allCategorys?.length >= 1
            ? allCategorys.map((btn) => (
                <Button
                  onClick={() => filterCategory(btn)}
                  key={btn.id}
                  variant="outlined"
                  size="medium"
                >
                  {btn}
                </Button>
              ))
            : ""}
        </div>
      </div>
      <Cards Food={Food} />
    </>
  );
}
