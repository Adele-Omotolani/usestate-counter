// import React from 'react'
// import { useState } from 'react';

// const UseState:React.FC = () => {
//     const [count, setCount] =useState<number>(0); 
//     const handleDecrease = () =>{
//       setCount((prev) => (prev > 0 ? prev - 1 : 0));
//       //    if (count > 0) {
//       //        setCount(count - 1);

//       //    } else {
//       //        setCount(0)
//       //        alert("can't decrease below 0");
//       //      }
//     }



//         const handleIncrease = () =>{
//         setCount(count +1)
//     } 
//      return (
//     <div className="flex gap-6 items-center">
//       <button onClick={handleDecrease} className="bg-red-500 font-bold h-[50px] w-[100px] rounded-md cursor-pointer">
//         Decrease
//       </button>
//       <h1 className="text-2xl font-bold">Count:{count}</h1>
//       <button onClick={handleIncrease} className="bg-red-500 font-bold h-[50px] w-[100px] rounded-md cursor-pointer">
//         increase
//       </button>
//     </div>
//   );
//     }  
   

// export default UseState



import React, { useState } from "react"

const UseState:React.FC = () =>{

  const [count, setCount] = useState<number>(0)

 
  const decreaseCount = ()=>{
    setCount((prev) => prev > 0 ? prev - 1 : 0)
  }
const increaseCount = ()=>{
  setCount((prev) => prev < 8 ? prev + 1 : 8)
  // if (count < 8){
  //   setCount(count + 1);
  // }else{
  //   setCount(0)
  // }
}
  return(
    <div>
      <button onClick={decreaseCount} >Decrease</button>
      <h1>{count}</h1>
      <button onClick={increaseCount}>Increase</button>

    </div>
  )
}

export default UseState