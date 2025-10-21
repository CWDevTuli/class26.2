import React, { useState } from 'react';
import './counter.css'
const Counter = () => {
    const[count,setCount]=useState(0);
    const increase=() =>{
        setCount(count +1)
    }
const decrease=()=>{
    setCount( count -1)
}
const Reset=()=>{
    setCount(0)
}
    return (
        <div>
            <div className='counter_box'>
                <button onClick={increase }>+</button>
                <h2>{count}</h2>
                <button onClick={decrease}>-</button>
            </div>
            <button on onClick={Reset}>Reset</button>
        </div>
    );
};

export default Counter;