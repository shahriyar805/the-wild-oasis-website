"use client";

import { useState } from "react";
import { User } from "@/interfaces";

interface CounterProps {
  users: User[];
}

function Counter({ users }: CounterProps) {
  const [counter, setCounter] = useState(0);

  return (
    <div>
      <p>There are {users.length} users.</p>
      <button onClick={() => setCounter((c) => c + 1)}>{counter}</button>
    </div>
  );
}

export default Counter;
