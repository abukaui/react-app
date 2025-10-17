import { useState } from "react";


 export function SetItem(){
            const item1= {title:"java",desc:"java is the best object orantied programming language"}
           const item2= {title:"javaScript",desc:"javaScript is the best object orantied programming language for frontend developer"}
          const item3= {title:"abuka",desc:"c++ is the best object orantied programming language"}
          const item4= {title:"ayela",desc:"c++ is the best object orantied programming language"}
          const item5= {title:"C++",desc:"c++ is the best object orantied programming language"}

    const arrayItem=[item1,item2,item3,item4, item5]

    const [items ,setItems] = useState(arrayItem)  
    const [current ,setCurrent] =   useState(0)

    function showIteam(){
      setCurrent(current+1 % items.length)
       
 }

 function showIteamp(){
    setCurrent(current -1)
 }

    return (
         <>
            <button onClick={showIteam} >next</button>
            <button onClick={showIteamp} >previos</button>
            {items.map((items,index)=>(
                   index ===current && ( <div key={index}>
                    <h3>{items.title}</h3>
                    <h3>{items.desc}</h3>
                   
                </div>
           ) ))}
         </>
    )
}

