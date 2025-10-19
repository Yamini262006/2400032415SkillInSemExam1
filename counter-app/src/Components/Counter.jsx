import React,{ useState } from "react";
function CounterFunction(){
    const [count,setCount]=useState(0);
    return (
        <div>
            <h2>Funtion Component</h2>
            <p>Count: {count}</p>
            <button onClick={()=>setCount(count+1)}>Increment</button>
            <button onClick={()=>setCount(count+1)}>decrement</button>
        </div>
    );
}
export default CounterFunction;