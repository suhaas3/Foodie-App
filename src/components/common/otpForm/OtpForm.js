import './OtpForm.css'

import React, { useEffect, useRef, useState } from 'react'

const OtpForm = () => {

  const OTP_INPUT_COUNT=5;
  const [inputArray,setInputArray]=useState(
    new Array(OTP_INPUT_COUNT).fill("")
  );

  const refs=useRef([])

  useEffect(() => {
    refs.current[0]?.focus()
  },[])


  const handleOtp = (value,index) => {
    if(isNaN(value)) return;

    const newValue=value.trim();
    const newArray=[...inputArray];
    newArray[index]=newValue.slice(-1);
    setInputArray(newArray);

    value && refs.current[index+1]?.focus()
  }

  const handleKeys=(e,index) => {
    const {key}=e.nativeEvent;
    if(!e.target.value && key == "Backspace"){
      refs.current[index-1]?.focus();  
    }
  }
  return (
    < div className='validate-app'>

      <div className='otp-app'>
        <h1>Validate your Otp</h1>
        {console.log(inputArray)}
        {inputArray.map((val,index) => {
            return <input 
            type='text' 
            className='otp-inputs' 
            key={index}value={inputArray[index]} 
            onChange={(e) => handleOtp(e.target.value,index)}
            ref={val => refs.current[index]=val}
            onKeyDown={(e) => handleKeys(e,index)}

            />
        })}
      </div>
    </div>
  )
}

export default OtpForm