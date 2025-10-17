import { useState } from "react";
import React from "react";

  export function  ConterApp(){

    const [count, setCount]=useState(0);
   

    function incremnt(){
        setCount(count + 1 )

    }
   function decriment(){
      if(count >0){
        setCount(count-1) 
          }
         }
 function colorhandeler(){

    if(count===0){
        return "blue"
    }
   return count > 0 ? "green":"red"
 }

 
  
     
    return (
        <>
             <div style={{textAlign:'center', padding:'20px',  color:colorhandeler()}}>
               <h3>the number is : {count}  and is {count % 2===0 ? 'even':'odd'}</h3>
             </div>

             <div style={{margin:'7px', padding:'12px', alignItems:'center',textAlign:'center'}}>
                <button style={{margin:'5px', borderRadius:'4px', backgroundColor:'brown', color:'white'}} onClick={incremnt}> increase</button>
             <button style={{margin:'5px', borderRadius:'4px', backgroundColor:'brown', color:'white'}} onClick={decriment}> decrease</button>
             <button style={{margin:'5px', borderRadius:'4px', backgroundColor:'brown', color:'white'}} onClick={()=>setCount(count-count)}>rest</button>

             </div>
            
             
        
            
        </>
    )

}