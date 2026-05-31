import React from 'react'

const App = () => {
 
  const [a, setA] = React.useState(0)

  const increaseBtn=() => {
   setA(prev => prev +1)
  }
   const decreaseBtn=() => {
    setA(a-1)
  }
   const jumpBtn=() => {
    setA(a+5)
  }
  return (
    <div className="app"> 

      <h1>{a}</h1>
    <div className="btn">
      <button onClick={increaseBtn}>increase</button>
      <button onClick={decreaseBtn}>decrease</button>
      <button onClick={jumpBtn}>jump by 5</button>
      </div>


    </div>
  )
}

export default App
