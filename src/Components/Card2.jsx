import { useState,useRef } from "react";


const cards = [
    {title:"Enjoy on your TV",
        content: "Watch on smart TVs, PlayStation, Xbox, Chromecast, Apple TV, Blu-ray players and more."
    },
    {title:"Download your shows to watch offline",
        content: "Save your favourites easily and always have something to watch."
    },
    {title:"Watch everywhere",
        content: "Stream unlimited movies and TV shows on your phone, tablet, laptop and TV."
    },
    {title:"Create profiles for kids",
        content: "Send kids on adventures with their favourite characters in a space made just for them — free with your membership."
    }
]

function Card2() {

    

  return (
    <div className="h-[925px] sm:h-[765px] md:h-[513px] lg:h-[488px] xl:h-[380px] bg-black text-white mt-[-16px] flex flex-col gap-10 px-[32px] lg:px-[80px] xl:px-[148px]">
        <div className="mt-[16px]">
            <h2 className="h-[30px] md:text-[18px] lg:text-[24px]"> More reasons to join</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-5">
            {cards.map((item,index) =>(
            <div className="max-h-[225px] lg:w-max-[550px] lg:h-[209px] xl:max-w-[258px] xl:h-[318px] border border-white rounded-2xl px-[16px] pt-[24px] pb-[128px] mt-[-16px] flex flex-col gap-3"> 
                <div className="lg:text-[20px] xl:text-[24px] leading-[125%]">{item.title}</div>
                <div>{item.content}</div>

            </div>

            
        ))}

        </div>
        
    </div>
    

  )
}

export default Card2;



