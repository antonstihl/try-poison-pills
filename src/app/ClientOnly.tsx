import "client-only";
import { useState } from "react";

export default function ClientOnly() {
  const [count, setCount] = useState(0);
  return (
    <button onClick={() => setCount((c) => c + 1)}>
      This is a client only thing with count {count}
    </button>
  );
}
