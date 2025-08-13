import { useState,useRef } from "react";
import FancyText from "./Number";

const movies = [
    {title:"rookie",
        img:"rookie.jpg",
        number:1
    },
    {title:"the royals",
        img:"royals.png",
        number:2
    },
    {title:"jaat",
        img:"Jaat.jpg",
        number:3
    },
    {title:"hit",
        img:"hit.png",
        number:4
    },
    {title:"chhaava",
        img:"chhaava.png",
        number:5
    },
    
    {title:"retro",
        img:"retro.jpg",
        number:6
    },
    {title:"sikandar",
        img:"retro.jpg",
        number:7
    },
    {title:"diplomat",
        img:"diplomat.jpeg",
        number:8
    },
    {title:"good bad ugly",
        img:"good.jpg",
        number:9
    },
]

function Card() {

    const scrollRef=useRef(null);
    const [showleft,setShowleft]= useState(false);
    const [showRight, setShowRight] = useState(true)

    const scroll=()=>{
        const container = scrollRef.current;
        if(container) {
            setShowleft(container.scrollLeft>0);
            setShowRight(container.scrollLeft + container.clientWidth < container.scrollWidth);

        }
    }

    const handleScrollRight=()=>{
        if (scrollRef.current){
            const screenWidth = window.innerWidth;
            const scrollAmount = screenWidth < 768 ? 120 : screenWidth < 1024 ? 500 : 860; // sm / md / lg

            scrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
            
        }
    };
    const handleScrollleft=()=>{
        if (scrollRef.current){
            const screenWidth = window.innerWidth;
            const scrollAmount = screenWidth < 768 ? 120 : screenWidth < 1024 ? 500 : 860;

            scrollRef.current.scrollBy({ left: -scrollAmount, behavior: "smooth" });
            
        }
    };

  return (
    // <div
    //   className="relative left-1/2 -translate-x-1/2 w-[200%] h-[200px] m-auto flex items-center justify-center 
    //              border-[0.25rem] border-transparent 
    //              rounded-t-[50%_100%] bg-black z-10 overflow-hidden"
    //   style={{
    //     background: `radial-gradient(50% 500% at 50% -420%, rgba(64, 97, 231, 0.4) 80%, rgba(0, 0, 0, 0.1) 100%)`,
    //     backgroundClip: 'padding-box',
    //   }}
    // >
    //   {/* Red fading curved roof */}
    //   <div
    //     className="absolute -top-[2px] left-0 w-full h-[8px] rounded-t-[50%_100%] z-20"
    //     style={{
    //       background: `linear-gradient(to right, transparent 0%, #dc2626 20%, #dc2626 80%, transparent 100%)`,
    //     }}
    //   />
    //  </div>

    <div className="px-[32px] lg:px-[80px] xl:px-[148px] bg-black mb-[56px] lg:mb-[64px] h-[205px] md:h-[260px] lg:h-[319px]  ">
        {/* Content */}
      <h2 className="text-white text-[18px] lg:text-[24px] font-bold bg-black h-[23px]  ">Trending Now</h2>

      <div className="relative">

        <div ref={scrollRef} onScroll={scroll}
        className="flex w-full overflow-x-auto scroll-smooth whitespace-nowrap">

            {movies.map((item,index) =>(
            <div key={index} className= "relative  flex justify-center flex-shrink-0 w-[132px] h-[167px] lg:w-[184px] lg:h-[209px] px-[10px] py-[5px] lg:py-[6px] xl:w-[224px] xl:h-[268px] md:px-[22px] xl:py-[8px] ">
                {/* <FancyText className="absolute top-[55%] left-11 z-20 " text={item.number}/> */}
                <img className="w-full max-w-[180px] h-full  rounded-xl hover:scale-106 hover:roundex-xl duration-300" src={item.img} alt="" />
                
        
            </div>

        ))}
        </div>

        {/* left scroll button */}
        {showleft && (
            <div className = "absolute left-0 top-[3px] w-[36px] h-[167px] lg:h-[209px] xl:h-[268px] pl-[12px] flex justify-center items-center  z-50 bg-black ">
            <button onClick={handleScrollleft} className="w-full max-w-[24px] h-[120px] bg-gray-800 rounded-xl">
                <img src="back.png" alt="" />

            </button>

            </div>

        )}

        {/* right scroll button */}
         <div  className = "absolute right-0 top-[3px] w-full max-w-[36px] h-[167px] lg:h-[209px] xl:h-[268px]  pl-[12px] flex justify-center items-center z-50 bg-black">
            <button onClick={handleScrollRight} className="w-full max-w-[24px] h-[120px] bg-gray-800 rounded-xl">
                <img src="forward.png" alt="" /> 

            </button>

        </div>

      </div>

    </div>
       
  );
}

export default Card;



