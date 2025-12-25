"use client";
import * as React from "react";
import { styled } from "@mui/material/styles";
import Card from "@mui/material/Card";
import CardHeader from "@mui/material/CardHeader";
import CardMedia from "@mui/material/CardMedia";
import CardContent from "@mui/material/CardContent";
import CardActions from "@mui/material/CardActions";
import Avatar from "@mui/material/Avatar";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import { red } from "@mui/material/colors";
import FavoriteIcon from "@mui/icons-material/Favorite";
import ShareIcon from "@mui/icons-material/Share";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import Image from "next/image";
import p1 from "../../Images/1.webp";
import p2 from "../../Images/2.webp";
import p3 from "../../Images/3.jpeg";
import p4 from "../../Images/4.jpg";
import p5 from "../../Images/5.jpg";
import p6 from "../../Images/6.jpeg";
import p7 from "../../Images/7.webp";
import p8 from "../../Images/8.jpg";
import meals from "../ArrCode/ArrCode";

import { useState } from "react";

const ExpandMore = styled((props) => {
  const { expand, ...other } = props;
  return <IconButton {...other} />; 
})(({ theme }) => ({
  marginLeft: "auto",
  transition: theme.transitions.create("transform", {
    duration: theme.transitions.duration.shortest,
  }),
  variants: [
    {
      props: ({ expand }) => !expand,
      style: {
        transform: "rotate(0deg)",
      },
    },
    {
      props: ({ expand }) => !!expand,
      style: {
        transform: "rotate(180deg)",
      },
    },
  ],
}));

export default function Cards({Food}) {

  return (
    <>
      <div className=" flex flex-wrap justify-around gap-2 mt-10 w-[90%] m-auto bg-[#]">
        {Food?.length >= 1 ? (
          Food.map((eat) => (
            <Card
              key={eat.id}
              style={{ backgroundColor: "#1C3D5A", color: "white" }}
              sx={{ maxWidth: 330 }}
            >
              <Image className="img-box" src={eat.img} alt="meal" />
              <CardContent>
                <div>
                  <div className=" mb-3 flex justify-between">
                    <span>{eat.title}</span>
                    <span>{eat.price}</span>
                  </div>
                  <Typography variant="body2" sx={{ color: "white" }}>
                    {eat.discription}
                  </Typography>
                </div>
              </CardContent>
            </Card>
          ))
        ) : (
          <h1 className=" text-[#1C3D5A] text-4xl font-bold">We don't have this dish.</h1>
        )}
      </div>
    </>
  );
}
