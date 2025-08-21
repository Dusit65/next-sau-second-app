import React from "react";
import { Itim } from "next/font/google"; // font import
import localFont from "next/font/local"; //local font import
import Image from "next/image"; //in public image import
import imgA from "./images/imgB.jpg";//"images" folder import
const itim = Itim({
  subsets: ["latin"],
  weight: ["400"],
});

//local font use
const dtiSAU2 = localFont({
  src: "./fonts/DTI-SAU2.otf",
  display: "swap",
});

//component upper case
//html lower case
export default function HomePage() {
  return (
    <div className="p-10">
      {/* This is localFont use---------- */}
      <h1
        className={`${dtiSAU2.className} text-4xl font-bold text-amber-900 text-center`}
      >
        DTI Coffee Cafe
      </h1>
      <h3 className="text-2xl font-bold text-amber-900 text-center">
        ร้านกาแฟอร่อยสุดยอด wow wow wow
      </h3>
      <hr className="my-4" />
      <p>
        Lorem, ipsum dolor sit amet consectetur adipisicing elit. Quasi vitae
        quidem saepe cupiditate ipsum. Suscipit earum saepe labore fuga rerum
        minima iste. Soluta ea quas vitae, sunt non culpa dolorum amet
        cupiditate maiores unde perferendis optio ab libero explicabo esse!
      </p>
      <hr className="my-4" />
      <p className={`${itim.className} text-center`}>
        Lorem, ipsum dolor sit amet consectetur adipisicing elit. Quasi vitae
        quidem saepe cupiditate ipsum. Suscipit earum saepe labore fuga rerum
        minima iste. Soluta ea quas vitae, sunt non culpa dolorum amet
        cupiditate maiores unde perferendis optio ab libero explicabo esse!
      </p>
      <hr className="my-4" />
      <Image
        src="/imgA.jpg" //public image
        alt="Image A"
        width={200}
        height={200}
        className="mx-auto rounded-3xl border-4 border-amber-900 p-3" //tailwindcss class
      />
      <Image
        src={imgA}
        alt="Image B"
        width={200}
        height={200}
      />
      {/* don't forget to configure next.config.js for remote image */}
      <Image
        src="https://cdn.pixabay.com/photo/2017/02/20/18/03/cat-2083492_1280.jpg"
        alt="Image C"
        width={200}
        height={200}
      />
      
    </div>
  );
}
