

// export default function App() {
//   return (
//  <div className="text-center p-10">

"use client"
import { useState } from "react";

  
//   <h1 className="">Contact ro'yxati</h1>

//   <p>Bu sahifada keyingi darslarda API bilan to'ldiriladi</p>
//  </div>
//   );
// }


export default function Contact(){
  const [count,, setCount] = useState(0)


  const add = () => setCount(count + 1);
  const subtract =() => {
    if (count === 0 ) return;
    setCount(count - 1);
  };

  return(
    <main style={{textAlign: "center"}}>
      <h1>Counter app</h1>
      <p>{count}</p>

      <button onClick={add}>Qo'shish    </button>


      <button onClick={subtract}>Ayirish</button>

      {count === 0 && <p>Manfiy son bo'lmaydi</p>}
    </main>
  )
}