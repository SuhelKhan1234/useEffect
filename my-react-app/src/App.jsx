
import './App.css'

import { useEffect, useState } from 'react'

function App() {
  const [count, setCount] = useState(0);
 const [total, setTotal] =  useState(1);
//Side effect function(Fist)
//Second -=> clean-up function
//Third => coma seprated depandance list


//variaction 1 run on every reander

// useEffect(() => {
//   alert("I will run on each renader")

// })


//Variavtion two

// useEffect(() => {
//   alert("I will run on only fist reander")

// }, [])



//Veriaction Three(3)


// useEffect(() => {
// alert("I will count every libe when count are starting")
// }, [count])


// variaction fout multipal depandancey

// useEffect(() => {
//   alert("Two varable are starting")
  
// }, [count, total])

// Variation number Five
//clineup funcation

useEffect(() => {
alert("Count is updated")
  return () => {
    alert("Count is unmounted form UI ")
  }
}, [count])





function handleClick(){
  setCount(count+1);
}

function handleClickTotal(){
setTotal(total-1);
}

  return (
    <div>
        <button onClick={handleClick} > Update Count </button>

        <br/>
        Number is: {count} 
        
         <br/>

          <button onClick={handleClickTotal} > Update Total </button>

        <br/>
        Total is: {total}     

      
    </div>
  
  )
}

export default App
