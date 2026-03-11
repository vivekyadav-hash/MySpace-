import React from "react";
import "./Hero.css";

function Hero() {
  return (
    <div className="flex gap-x-16 items-center">
      
      <div className="w-full">
        <img
          src="/public/images/coding workspace-Photoroom.png"
          alt="coding workspace"
        />
      </div>

      <div className=" text-left max-w-xl ">
        <p className=" text-lg">Hi there ! 👋</p>

        <h2 className=" text-4xl">Vivek Yadav</h2>

        <h4 className=" m-0">
          Full-Stack Web Developer who loves creating clean and interactive
          web experiences. I specialize in modern JavaScript technologies and
          enjoy working with React to build fast and responsive applications.
          I'm always curious to learn new technologies and practice Data
          Structures & Algorithms on LeetCode.
        </h4>

      </div>

    </div>
  );
}

export default Hero;