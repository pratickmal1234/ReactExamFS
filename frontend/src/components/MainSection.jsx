import React from "react";
import { Curd } from "./Curd";
import { useSelector } from "react-redux";


export const MainSection = () => {
    const tasks = useSelector((state) => state.task.tasks);
  return (
    <>
      {tasks?.map((item) => (
        <Curd
          key={item._id}
          id={item._id}
          title={item.title}
          description={item.description}
        />
      ))}
    </>
  );
};