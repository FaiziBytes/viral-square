import React, { useState } from "react";
import Title from '../title';
import ideation from "../../../../images/ideation.svg";
import ideationBlack from "../../../../images/Ideation-black.svg"
import Technology from '../technology';
import miro from "../../../../images/miro.png";
import blasmaiq from "../../../../images/Balsamiq.png";
import figma from "../../../../images/figma.svg";
import sketch from "../../../../images/sketch.svg";
import adobeXD from "../../../../images/adob.svg";
const ProductDesign = () => {
  const [state, setState] = useState("ideation-and-wireframing");
  const [blackIcons, setBlackIcons] = useState({
    "ideation-and-wireframing": ideation,
    "user-experience-ux": ideationBlack,
    "user-interface-ui": ideationBlack,
    "prototyping": ideationBlack,
  });
  const titleItems = [
    {
      key: "ideation-and-wireframing",
      img: blackIcons["ideation-and-wireframing"],
      title: "Ideation and wireframing",
      desc: "Transforming ideas into clear blueprints that guide every design decision.",
    },
    {
      key: "user-experience-ux",
      img: blackIcons["user-experience-ux"],
      title: "User Experience (UX)",
      desc: "Transforming ideas into clear blueprints that guide every design decision.",
    },
    {
      key: "user-interface-ui",
      img: blackIcons["user-interface-ui"],
      title: "User Interface (UI)",
      desc: "Transforming ideas into clear blueprints that guide every design decision.",
    },
    {
      key: "prototyping",
      img: blackIcons["prototyping"],
      title: "Prototyping",
      desc: "Transforming ideas into clear blueprints that guide every design decision.",
    },
  ];


  const content = {
    "ideation-and-wireframing": {
      title: "Ideation and Wireframing",
      tech: [
        { img: miro, name: "Miro" },
        { img: blasmaiq, name: "Balsamiq" },
      ],
    },
    "user-experience-ux": {
      title: "User Experience (UX)",
      tech: [
        { img: miro, name: "Miro" },
        { img: figma, name: "Figma" },
      ],
    },
    "user-interface-ui": {
      title: "User Interface (UI)",
      tech: [
        { img: figma, name: "Figma" },
        { img: sketch, name: "Sketch" },
        { img: adobeXD, name: "Adobe XD" },
      ],
    },
    prototyping: {
      title: "Prototyping",
      tech: [
        { img: sketch, name: "Sketch" },
        { img: figma, name: "Figma" },
        { img: adobeXD, name: "Adobe XD" },
      ],
    },
  };

  const active = content[state]; // current selected content

  return (
    <div className="px-2 flex gap-7">
      
      {/* LEFT SIDE TITLES */}
      <div className="w-[23%] flex flex-col gap-3">
        {titleItems.map((item) => (
          <Title
            key={item.key}
            onClick={() => {
                  setState(item.key)
                  setBlackIcons({
                        "ideation-and-wireframing": item.key === "ideation-and-wireframing" ? ideation : ideationBlack,
                        "user-experience-ux": item.key === "user-experience-ux" ? ideation : ideationBlack,
                        "user-interface-ui": item.key === "user-interface-ui" ? ideation : ideationBlack,
                        "prototyping": item.key === "prototyping" ? ideation : ideationBlack,
                  })
            }}
            color={state === item.key ? "#000" : "#7E7E7E"}
            hidden={state === item.key ? "block" : "none"}
            fontWeight={state === item.key ? "bold" : "400"}
            img={item.img}
            title={item.title}
            description={item.desc}
          />
        ))}
      </div>

      {/* RIGHT SIDE CONTENT */}
      <div className="w-[80%]">
        <h1 className="text-2xl font-medium">{active.title}</h1>

        <div className="grid grid-cols-6 gap-6 mt-5">
          {active.tech.map((t) => (
            <Technology key={t.name} image={t.img} name={t.name} />
          ))}
        </div>
      </div>

    </div>
  );
};

export default ProductDesign;
