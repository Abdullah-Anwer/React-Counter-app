import React, { useState } from "react";

const Counter = () => {

const [count , setCount] = useState("0")

const Increment = ()=>{
    setCount(count + 1)
}

const decrement = ()=>{
    setCount(count - 1)
}




  return (


    <div>
        <h1>Count {count}</h1>
        <button onClick={Increment} >Increment</button>
        <button onClick={decrement} >Decrement</button>
        <button onClick={() => setCount(0)}>Reset</button>
    </div>
  )
}

export default Counter