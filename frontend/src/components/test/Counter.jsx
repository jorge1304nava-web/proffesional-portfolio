import { useState } from 'react'

function Counter() {
  const [count, setCount] = useState(5)

  return (

    <div>
      <h2>{count}</h2>
      <button className="
      bg-blue-600
      hover:bg-blue-700
      mx-4
      px-6 py-3
      rounded-lg
      transition-colors"
      
      onClick={() => setCount(count + 1)}>Increase</button>

      <button className="
      bg-blue-600
      hover:bg-blue-700
      mx-4
      px-6 py-3
      rounded-lg
      transition-colors"
      
      onClick={() => setCount(count - 1)}>Decrease</button>
      
      <div className="bg-black/20 backdrop-blur-lg border border-black/30 rounded-xl p-6">
        Glass Effect
      </div>
    </div>
  )
}

export default Counter