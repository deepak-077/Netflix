import { useState } from 'react'
import './App.css'
import Navbar from './Components/Navbar'
import Hindi from './Components/Hindi'
import Card from './Components/Card'
import Card2 from './Components/Card2'

function App() {
  const [language,setLanguage]=useState("EN");
  
  return (
    <div className='bg-black'>
      <div>
         {language ==="EN" ?(
        <Navbar language={language} setLanguage={setLanguage}/>
        ) : (
          <Hindi language={language} setLanguage={setLanguage}/>
        )
        }
      </div>
      <Card/>
      {/* <Card2/> */}
     
    </div>
   

  )
}

export default App
