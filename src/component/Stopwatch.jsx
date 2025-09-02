import React, { useEffect, useRef, useState } from "react";

const Stopwatch = () => {
  const [isRunning, setIsRunning] = useState(false);
  const [elapsedTime, setElapsedTime] = useState(0);
  const intervalIdRef = useRef(null);
  const startTimeRef = useRef(0);

  useEffect(() => {

    if(isRunning){
        intervalIdRef.current= setInterval(()=>{
            setElapsedTime(Date.now() - startTimeRef.current); //Calls to update how much time has passed and how long it's been running
        }, 10);  // update every 10 ms
    }
    return()=>{
        clearInterval(intervalIdRef.current);
    };
  }, [isRunning]);

  //start, stop, reset handlers
  const start = () => {
    setIsRunning(true);
    //allows the stopwatch to resume from where it left off.
    //Records the actual start time startTimeRef.current, but subtracts any existing elapsedTime
    startTimeRef.current = Date.now() - elapsedTime;        
  };

  const stop = () => {
    setIsRunning(false);
  };

  const reset = () => {
    setElapsedTime(0);
    setIsRunning(false);
  };

  const formatTime = () => {
    let hours= Math.floor(elapsedTime/(1000* 60*60));
    let minutes= Math.floor(elapsedTime/(1000* 60) % 60); 
    let seconds= Math.floor(elapsedTime/(1000) % 60);
    let milliseconds= Math.floor((elapsedTime % 1000)/10);

    hours= String(hours).padStart(2,"0");
    minutes= String(minutes).padStart(2,"0");
    seconds= String(seconds).padStart(2,"0");
    milliseconds= String(milliseconds).padStart(2,"0");

    return `${minutes}:${seconds}:${milliseconds}`;
  };

  return (
    <>
    <div className="text-center text-4xl md:text-6xl text-slate-800 mt-8 font-semibold font-serif">Stopwatch⏱️</div>
    <div className="border-4 border-slate-600 bg-white mt-8 mx-4 sm:mx-12 md:mx-32 lg:mx-[400px] p-6 sm:p-10 rounded-[70px] text-slate-800 font-semibold shadow-lg">
      <div className="flex items-center justify-center mt-3 text-4xl sm:text-5xl md:text-7xl">
        {formatTime()}
      </div>
      <div className="flex flex-wrap items-center justify-center mt-5 gap-3">
        <button onClick={start} className="text-white font-semibold text-lg sm:text-xl border-2 border-green-400 bg-green-500 px-6 sm:px-8 py-2 rounded-xl hover:bg-green-600 hover:scale-110 transition">
          Start
        </button>
        <button onClick={stop} className="text-white font-semibold text-lg sm:text-xl border-2 border-red-400 bg-red-500 px-6 sm:px-8 py-2 rounded-xl hover:bg-red-600 hover:scale-110 transition">
          Stop
        </button>
        <button onClick={reset} className="text-white font-semibold text-lg sm:text-xl border-2 border-sky-400 bg-sky-500 px-6 sm:px-8 py-2 rounded-xl hover:bg-sky-600 hover:scale-110 transition">
          Reset
        </button>
      </div>
    </div>
    </>
  );
};

export default Stopwatch;
