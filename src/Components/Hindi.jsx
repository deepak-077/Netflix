import { useState } from "react";
import LanguageSelector from "./LanguageSelector";

function Hindi({language,setLanguage }){

  const [clicked, setClicked] = useState(false);

    return(
         <div 
      className='relative bg-cover bg-center h-[720px]'
      style={{backgroundImage:`url(hindi.jpg)`}}

    
    >
        <div className="absolute inset-0 bg-gradient-to-br from-black/70  to-black/70 pointer-events-none"></div>
      <div className='mb-[-120px] px-[24px] sm:px-[148px]'>
        <header className=' flex flex-col sm:flex-row justify-around sm:justify-between items-center h-[80px] sm:h-[88px] ml-[-16px] relative z-50'>
      <div className=' h-[40px] ml-[16px] w-full max-w-[346px]'>
        <img className='w-[148px] h-[24px] md:h-[40px]' src="Vector3.svg" alt="" />
      </div>
     
      <div className='w-full max-w-[694px] h-[38px] ml-[-12px] p-[3px] gap-2 flex justify-start md:justify-end'>
        <div onClick={() =>{
          setClicked((prev) =>!prev)
        }}
        className="flex justify-center items-center h-[32px] max-w-[124px] min-w-[32px] py-[6px] pr-[36px] pl-[34px] rounded-sm bg-transparent border bg-white gap-1" >

            <img className="w-[20px] h-[20px]" src="translate.png" alt="" />
            <button className="text-black font-semibold">
              {language === "EN" ? "English" : "Hindi"}

            </button>
            {/* dropdown menu */}
              {clicked && (
                <LanguageSelector
                  language={language}
                  setLanguage={setLanguage}
                  setClicked={setClicked}
                />
              )}
          
        </div>
        
        <button className=' bg-red-600 text-white font-semibold h-[32px] max-w-[99px] w-full rounded-sm'>
          साइन इन करें

        </button>

      </div>
    </header>

      </div>

      {/* content */}
      
      
      <div className=" relative z-50 flex flex-col justify-center items-center text-white h-[500px] md:h-[418px] px-[32px] pb-[32px]  top-1/7 md:top-1/4 mt-[-32px]  text-center flex-wrap ">
        
        <h1 className="w-full max-w-[588px] text-[32px] lg:text-[40px] xl:text-[56px]  xl:h-[140px] lg:h-[100px] lg:w-[500px] xl:w-[588px] md:h-[80px] md:w-[432px] mb-[8px] md:mb-[16px] font-[900]  leading-[125%]">अनलिमिटेड फ़िल्में, टीवी शो, और बहुत कुछ</h1>
      
     
        <p className="max-w-[588px] h-[40px] md:h-[25px] text-[16px] xl:text-[20px] mb-[16px] xl:mb-[32px] lg:mb-[24px] font-semibold"> ₹149 से शुरू होता है. कभी भी कैंसल करें. </p>
        <h3 className="max-w-[588px] h-[72px] lg:h-[24px] sm:h-[48px] text-[16px] ">देखने के लिए तैयार हैं? अपनी मेंबरशिप बनाने या रीस्टार्ट करने के लिए अपना ईमेल एड्रेस डालें.</h3>
        
        <div className="w-full flex flex-col sm:flex-row justify-center items-center pt-[16px] gap-3 h-[128px] sm:h-[72px]">
            <input className="w-full max-w-[535px] md:max-w-[367px]  h-[48px] md:h-[56px] px-[16px] pb-[8px] bg-transparent border rounded-sm  " type="text" placeholder="ईमेल एड्रेस" />
            <div className="flex justify-center items-center w-full max-w-[160px] min-w-[116px]  h-[56px] bg-red-600 rounded-sm  md:mt-0 ">
                <button className="font-[500]  text-[24px] ">शुरू करें </button>
            <img className="w-[20px] h-[20px] ml-2.5" src="right.png" alt="" />

            </div>
            

        </div>

      </div>
      </div>
      
      
    
      
    

    )
}
export default Hindi;