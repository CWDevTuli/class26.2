import React, { useState } from 'react';

const Toggle = () => {
    const [show,setShow ]=useState(true)
    const showhide =()=>{
        if(show==true){
            setShow(false)
        }
        else{
            setShow(true)
        }
    }
    return (
        <div>
            {
                show? <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quia quo deserunt odio molestiae rerum porro numquam error aliquid veritatis nam doloribus repudiandae eaque vitae, quas ut et mollitia dignissimos praesentium excepturi quibusdam nisi unde odit dolor. Hic optio nulla sunt, magni qui asperiores, amet, ab ex quos sequi facilis vitae.</p>:<></>
            }
            <button onClick={showhide}>Show/Hide</button>
        </div>
    );
};

export default Toggle;