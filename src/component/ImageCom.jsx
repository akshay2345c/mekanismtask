import React, { useState } from 'react'
import "./ImageCom.css"
import { FaArrowRightLong } from "react-icons/fa6";
import { FaArrowLeftLong } from "react-icons/fa6";




const ImageCom = () => {

  const [currentid, setid] = useState(1)
  const imgobject = [
    {
      imglink: "https://picsum.photos/id/1015/800/400",
      id: 1
    },

    {
      imglink: "https://picsum.photos/id/1016/800/400",
      id: 2
    },
    {
      imglink: "https://picsum.photos/id/1018/800/400",
      id: 3
    },
  ]

  const preimg = () => {


   if (currentid > 1 && currentid <3 ) {
   if (1 <currentid <4) {
      setid(currentid - 1)
    }
    else{
      setid(currentid)
    }
    } 

  }


  const nextimg = () => {
    if (1 < currentid <3) {
      setid(currentid + 1)
    }
   
    

  }
  return (
    <>
      <div className='imgmain'>
        <h1>Accordian</h1>
        {
          <ul className='imgmain'>
            {imgobject.map((img) => (
              // A unique 'key' prop is required for each element in the list


              <li key={img.id} className='imgcon'>


 {img.id === currentid ? (
          <img src={img.imglink} alt={img.id} />
        ) : (
          // You can render null to show nothing if the condition is false, 
          // or another element (e.g., <p>Not current image</p>)
          null 
        )}
     
           




                <FaArrowRightLong className='righticon icon' onClick={nextimg} />

                <FaArrowLeftLong className='lefticon icon' onClick={preimg} />


              </li>

            ))}
          </ul>
        }






      </div>

    </>
  )
}

export default ImageCom


