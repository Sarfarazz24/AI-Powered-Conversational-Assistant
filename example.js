import {useState } from 'react'
function example(){
    const [a,Seta]=useState(0);
    function click(){
        Seta(a)+1;
    }
    return (
        <>
        <button onClick={click}>Click Me!</button>
        </>
    )
}
export default example;