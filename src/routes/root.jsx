import { Link, useLoaderData } from "react-router-dom";
import { getBooks, getInSituImages, getVideos } from "../books.js";
import Info from "../components/Info.jsx";
import NewsContainer from "../components/NewsContainer.jsx";


import logo2 from "/assets/logos/Fiery_Color_010_ok copy 2.png";
import logo3 from "/assets/logos/Fiery_Color_011 copy 2.png";
import logo4 from "/assets/logos/Fiery_Color_012 copy 2.png";
import logo5 from "/assets/logos/Fiery_Color_013 copy 2.png";
import logo6 from "/assets/logos/Fiery_Color_014 copy 2.png";
import logo7 from "/assets/logos/Fiery_Color_015 copy 2.png";
import logo8 from "/assets/logos/Fiery_Color_016 copy 2.png";
import logo9 from "/assets/logos/Fiery_Color_017 copy 2.png";
import logo10 from "/assets/logos/Fiery_Color_018 copy 2.png";
import logo11 from "/assets/logos/Fiery_Color_019 copy 2.png";
import logo12 from "/assets/logos/Fiery_Color_020 copy 2.png";
import logo13 from "/assets/logos/Fiery_Color_019 copy 2.png";

import dodecahedron from "/assets/small poly.png";
import inSitu1 from "/assets/inSituImages/IMG_9269 copy.jpeg"
// import logo1 from "/assets/logos/Fiery_Color_001 copy.png";

export async function loader() {
  const books = await getBooks();
  const inSituImages = await getInSituImages();
    // const videos = await getVideos ();
  //   const logos = await getLogos();
  return { books, inSituImages };
}

const dog = inSitu1

export default function Root() {
  //   const { logos, books, inSituImages } = useLoaderData();
  const { books } = useLoaderData();
  return (
    <>
       {/* <div className="absolute pt-3 right-0 px-4">
          <NewsContainer/>
      </div> */}
      <div className=" pt-3 pb-2 px-2.5">
      <div className="absolute right-2 px-2">
          <NewsContainer/>
      </div>
   {/* 1 */}
    <div className="flex items-center border-b-[2px]"> 

       <Link to={`books/1`} className="flex items-center gap-2"> 
      <img src={books[0].logo} className="w-10 h-9"></img> 
      <h1 className="px-0.5 text-xs">{books[0].year}</h1> 
    </Link> 
  </div>
  {/* 2 */}
<div className="flex items-center border-b-[2px] gap-4">
  <Link to={`books/7`} className="flex items-center gap-2">
    <img src={logo2} alt="" className="w-10 py-0.5" />
    <h1 className="text-xs">{books[6].year}</h1>
  </Link>
</div>
{/* 3 */}
        <div className="flex items-center border-b-[2px] gap-2">
          <img src={logo3} alt="" className="w-10 py-0.5 " />
          <h1 className="px-0.5 text-xs"></h1>
        </div>
{/* 4 - ROLLINGROLL (normal + special edition) */}
<div className="flex items-center gap-2 border-b-[2px]">
  <Link to={`books/8`} className="flex items-center gap-2">
    <img src={books[7].logo} className="w-10 h-9" />
    <h1 className="text-xs">{books[7].year}</h1>
  </Link>
  <span className="text-xs">/</span>
  <Link to={`books/9`} className="flex items-center gap-2">
    <h1 className="text-xs">{books[8].year}</h1>
  </Link>
</div>
{/* 5 */}
<div className="flex items-center gap-2 border-b-[2px]">
  <img src={logo5} alt="" className="w-10 py-0.5" />
  <h1 className="text-xs"></h1>
</div>
{/* 6 - the Toblerones (normal + special edition) */}
<div className="flex items-center gap-2 border-b-[2px]">
  <Link to={`books/10`} className="flex items-center gap-2">
    <img src={books[9].logo} className="w-10 h-9" />
    <h1 className="text-xs">{books[9].year}</h1>
  </Link>
  <span className="text-xs">/</span>
  <Link to={`books/11`} className="flex items-center gap-2">
    <h1 className="text-xs">{books[10].year}</h1>
  </Link>
</div>
            {/* <div className="flex items-baseline border-b-[2px]">
                    <Link to={`books/1`} className=""> <img src={books[0].logo} className="w-10 h-9"></img>
              <h1 className="px-0.5 text-xs">{books[0].year}</h1> </Link> <span>  </span>
            <Link to={`books/2`} className="">   <img src={books[1].logo} className="w-10 h-9"></img>
              <h1 className="px-0.5 text-xs">{books[1].year}</h1>     </Link>
            </div> */}
    
        
        {/* Book 2 - Isabelle Cornaro */}
       
  
{/* 7 - 484 (normal + special edition), then Le Livre du The (normal + special edition) */}

<div className="flex items-center border-b-[2px] gap-2">
  <Link to={`books/5`} className="flex items-center gap-2">
    <img src={books[4].logo} className="w-10 h-9" />
    <h1 className="text-xs">{books[4].year}</h1>
  </Link>
  <span className="text-xs">/</span>
  <Link to={`books/6`} className="flex items-center gap-2">
    <h1 className="text-xs">{books[5].year}</h1>
  </Link>
  <Link to={`books/12`} className="flex items-center gap-2">
    <h1 className="text-xs">{books[11].year}</h1>
  </Link>
  <span className="text-xs">/</span>
  <Link to={`books/13`} className="flex items-center gap-2">
    <h1 className="text-xs">{books[12].year}</h1>
  </Link>
</div>


{/* 8 */}
<div className="flex items-center border-b-[2px]">
  <Link to={`books/4`} className="flex items-center gap-2">
    <img src={books[3].logo} className="w-10 h-9" />
    <h1 className="text-xs">{books[3].year}</h1>
  </Link>
</div>

{/* 9 */}

<div className="flex items-center gap-2 border-b-[2px]">
  <img src={logo8} alt="" className="w-10 py-0.5" />
  <h1 className="text-xs"></h1>
</div>

{/* 10 */}

<div className="flex items-center gap-2 border-b-[2px]">
  <img src={logo10} alt="" className="w-10 py-0.5" />
  <h1 className="text-xs"></h1>
</div>

{/* 11 */}

<div className="flex items-center gap-2 border-b-[2px]">
  <img src={logo9} alt="" className="w-10 py-0.5" />
  <h1 className="text-xs"></h1>
</div>

{/* 12 */}

<div className="flex items-center gap-2 border-b-[2px]">
  <img src={logo12} alt="" className="w-10 py-0.5" />
  <h1 className="text-xs"></h1>
</div>

{/* 13 */}

  <div className="flex items-center border-b-[2px] gap-2">
  <Link to={`books/2`} className="flex items-center gap-2">
    <img src={books[1].logo} className="w-10 h-9" />
    <h1 className="text-xs">{books[1].year}</h1>
  </Link>
  <span className="text-xs">/</span>
  <Link to={`books/3`} className="flex items-center gap-2">
    {/* Uncomment to add an image later: */}
    {/* <img src={books[2].logo} className="w-10 h-9" /> */}
    <h1 className="text-xs">{books[2].year}</h1>
  </Link>
  {/* air light water cool (normal + special edition) */}
  <Link to={`books/14`} className="flex items-center gap-2">
    <h1 className="text-xs">{books[13].year}</h1>
  </Link>
  <span className="text-xs">/</span>
  <Link to={`books/15`} className="flex items-center gap-2">
    <h1 className="text-xs">{books[14].year}</h1>
  </Link>
</div>

      </div>

      <hr />
      {/* <div className="absolute right-0">
        <News/>
      </div> */}
      
      <div className="flex justify-center">
        <div className="px-4 py-4 max-w-3xl">
          <img src={dog}/>
        </div>
      </div>
      <hr />
      <div className="px-3">
        <Info />
      </div>

      <div className="flex justify-center  py-9">
        <img src={dodecahedron} alt="" className="w-32 py-9" />
      </div>


    </>
  );
}

// Fiery_Color_014 copy 2.png
// Fiery_Color_018 copy 2.png
