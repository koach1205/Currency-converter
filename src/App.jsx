import { useState } from 'react'

import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Inputbox from './Components/Inputbox.jsx'
import useCurrencyinfo from './hooks/useCurrencyinfo.js'


function App() {
  const [count, setCount] = useState(0)
  const [amount, setAmount]=useState(0);
  const [from,setFrom]=useState('usd');
  const [to,setTo]=useState('inr');
  const [convertedAmount, setconvertedAmount]=useState(0)

 const currencyInfo= useCurrencyinfo(from);
 const options= Object.keys(currencyInfo);


 const swap=()=>{
  setFrom(to)
  setTo(from)
  setconvertedAmount(amount)
  setAmount(convertedAmount)

 }

  const convert=()=>{
    if (currencyInfo && currencyInfo[to]) {
    setconvertedAmount((amount * currencyInfo[to]).toFixed(2));
  } else {
    setconvertedAmount(0);
  }
 }

  return (
    <div className='w-full h-screen flex flex-wrap justify-center items-center bg-cover bg-no-repeat' 
    style={{backgroundImage:"url(https://images.pexels.com/photos/1089438/pexels-photo-1089438.jpeg)"}}
    >

    <div className='w-full'>
      <div className='w-full max-w-md mx-auto border border-gray-60 rounded-lg p-5 backdrop-blur-sm bg-white/30'>
      
      <form onSubmit={(e)=>{
        e.preventDefault();
        convert();
      }}>

        <div className='w-full mb-1'>
              <Inputbox
              
              label="from"
              amount={amount}
              currencyOptions={options}
              onCurrencychange={(currency)=>setFrom(currency)}
              onAmountchange={(amount)=>setAmount(amount)}  
               selectedCurrency={from}


              
              />
              


      </div>
      <div className='relative justify-center items-center w-full h-0.5'>

        <button 
         className="absolute -top-3 left-1/2 -translate-x-1/2 bg-green-500 text-white px-3 py-1 rounded-full shadow-md hover:bg-green-600 transition"
         type='button'
        
        onClick={swap}>Swap</button>
      
      
      </div>
<div className='w-full mb-1'>
      <Inputbox 
      label="to"
      currencyOptions={options}
      amount={convertedAmount}
      onCurrencychange={(currency)=>setTo(currency)}
      selectedCurrency={to}
      amountDisabled
      />
      </div>
    <button
    className='w-full bg-blue-600 text-white' 
    type='submit'>Convert {from.toUpperCase()} to {to.toUpperCase()}</button>


      </form>
      </div>
    </div>


    </div>
  )
}

export default App
