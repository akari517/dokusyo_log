import { useState } from 'react'

export function NoteViewingPage() {
  const [count, setCount] = useState(0)

  return (
    <>
      {/* ...（略）... */}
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
