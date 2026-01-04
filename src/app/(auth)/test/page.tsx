'use client'
// import React, { useReducer }   from 'react'
import { useState,useEffect } from 'react';
import { Button } from "@/components/ui/button"

const TestPage = () => {
 
  const [count, setCount] = useState(0);
 
  useEffect(() => {
    console.log("Count changed:", count);
  }, [count]);

  return (
    <div>
        <Button onClick={() => setCount(count + 1)}>
      Increment
    </Button>
    <Button onClick={() => setCount(count - 1)}>
      Decrement
    </Button>
    <Button onClick={() => setCount(0)}>
     reset
    </Button>
    <p>Count: {count}</p>
    </div>
  )
}

export default TestPage