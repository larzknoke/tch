import Layout from "@/components/ui/layouts/layout";
import Image from "next/image";
import HeaderText from "@/components/ui/header-text";
import { useState } from "react";
import Lightbox from "yet-another-react-lightbox";
import Thumbnails from "yet-another-react-lightbox/plugins/thumbnails";
import "yet-another-react-lightbox/styles.css";
import "yet-another-react-lightbox/plugins/thumbnails.css";

function Vorstand() {
  const vorstand = [
    {
      position: "1. Vorsitzender",
      name: "Karsten Jung",
      taetigkeit: "Leitung der Vereinsgeschäfte",
      email: "info@tc1928.com",
      image: "/images/vorstand/kj.jpg",
    },
    // {
    //   position: "2. Vorsitzender",
    //   name: "Erdal Kilic",
    //   taetigkeit: "Anlagenpflege und Instandhaltung",
    //   email: "info@tc1928.com",
    //   image: "/images/vorstand/ek.jpg",
    // },
    {
      position: "Kassenwart",
      name: "Uta Holz",
      taetigkeit: "Finanzen",
      email: "kasse@tc1928.com",
      image: "/images/vorstand/uh.jpg",
    },
    {
      position: "Sportwart",
      name: "Christian Henning",
      taetigkeit: "Organisation des Spielbetriebs",
      email: "sportwart@tc1928.com",
      image: "/images/vorstand/ch.jpg",
    },
    {
      position: "2. Sportwart",
      name: "Pierre Henf",
      taetigkeit: "Unterstützung des Sportwarts",
      email: "sportwart@tc1928.com",
      image: "/images/vorstand/ph.jpg",
    },
    {
      position: "Jugendwart",
      name: "Frank Klingspor",
      taetigkeit: "Betreuung der Jugendabteilung",
      email: "sport@tc1928.com",
      image: "/images/vorstand/fk.jpg",
    },
    {
      position: "Pressewart",
      name: "Lars Knoke",
      taetigkeit: "Öffentlichkeitsarbeit und Online-Kommunikation",
      email: "presse@tc1928.com",
      image: "/images/vorstand/lk.jpg",
    },
    {
      position: "Schriftwart/Fotografie",
      name: "Daniela Klingspor",
      taetigkeit: "Dokumentation und Fotos",
      email: "info@tc1928.com",
      image: "/images/vorstand/dk.jpg",
    },
  ];

  return (
    <div className=" my-20 px-5 md:px-0">
      <HeaderText text="Vorstand" />
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-10 my-10">
        {vorstand.map((position) => {
          return (
            <div className="text-center">
              <img
                src={position.image}
                alt={position.name}
                className="rounded-sm my-2 w-full mb-4"
              />
              <h4 className="text-tch-blue">{position.position}</h4>
              <h3>{position.name}</h3>
              <p className="mt-2">{position.taetigkeit}</p>
              <a
                className="text-tch-blue mt-3 text-xs md:text-base"
                href={`mailto:${position.email}`}
              >
                {position.email}
              </a>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Vorstand;

Vorstand.getLayout = function getLayout(page) {
  return <Layout>{page}</Layout>;
};
