import { useState } from 'react'

export function BookshelfPage() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1>Get started</h1>
      {/* ...（略）... */}
      <button
        type="button"
        className="counter"
        onClick={() => setCount((count) => count + 1)}
      >
        Count is {count}
      </button>
      {/* ...（略）... */}
    </>
  )
}
