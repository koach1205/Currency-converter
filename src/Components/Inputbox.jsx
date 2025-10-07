import { useId } from "react"
import React from 'react'

function Inputbox({
    label,
    amount,
    onAmountchange,
    onCurrencychange,
    currencyOptions=[],
    selectedCurrency='usd',
    amountDisabled=false,
    currencyDisabled=false,
    className="",
 
    
}) {
  const id=useId();
  return (
    <div className={`bg-white p-3 rounded-lg text-sm flex ${className}`}> 
        <div className='w-1-2'>
          
            <label htmlFor={id} className='text-black/40 mb-2 incline-block'>{label}</label>
            <input 
            id={id}
            type="number"
            placeholder='amount'
            className='outline-none  w-full bg-trasparent py-1.5'
            value={amount}
            disabled={amountDisabled}
            onChange={(e)=>{
                onAmountchange && onAmountchange(Number(e.target.value))
            }} />
        </div>

        <div className='w-1/2 flex flex-wrap justify-end text-right'>
            <p className='text-black/40 mb-2 w-full'> Currency Type</p>
            <select 
            className='rounded-lg px-1 py-1 text-black  bg-gray-100 cursor-pointer outline-none'
            value={selectedCurrency}
            onChange={(e)=>{
              onCurrencychange && onCurrencychange(e.target.value)

            }}
            disabled={currencyDisabled}
            >
            {currencyOptions.map((currency)=>(
              <option key={currency}
              value={currency}
              >{currency}</option>
            ))}
            </select>
        </div>



    </div>
  )
}

export default Inputbox
