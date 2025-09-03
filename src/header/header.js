
import React from "react";
import envatologo from '../assets/envato_market-dd390ae860330996644c1c109912d2bf63885fc075b87215ace9b5b4bdc71cc8.svg';


function HeadQ(){
    return(
        <header className="headq">
      
 <a className="headq__brand" href="/" aria-label="Envato Market"><img src={envatologo} alt="Envato Market" /></a>

       <button className="buy1"> Buy now</button>
        
    </header>
         
       
        
       

    );
}
  export default HeadQ;