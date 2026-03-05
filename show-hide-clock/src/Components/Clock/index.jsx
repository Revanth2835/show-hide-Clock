import { useEffect, useState } from "react";
import "./index.css";

const Clock = () => {
  const [time, setTime] = useState(new Date().toLocaleTimeString());
  
  useEffect(()=>{
    const tick = () => {
    const date = new Date();
    setTime(date.toLocaleTimeString());
  };
   const timerId = setInterval(tick, 1000);
 
  return () => clearInterval(timerId);

  },[])
  return (
    <div>
      <h1>Clock</h1>
      <p>{time}</p>
    </div>
  );
};

export default Clock;
