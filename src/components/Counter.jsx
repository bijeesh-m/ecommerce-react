import React, { useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { increment, decrement, addByValue } from '../features/counter/counterSlice';

const Counter = () => {



    const [value, setValue] = useState(0)
    const [num, setNum] = useState(0);

    const { count } = useSelector((state) => state.counter);
    const dispatch = useDispatch()

    const decre = () => {
        dispatch(decrement())
    }
    const incre = () => {
        dispatch(increment())
    }

    const incrementByValue = () => {
        dispatch(addByValue(Number(value)))
        setValue(0)
    }

    const expensiveCalculation = (value) => {
        console.log("Calculating...");
        return value * 2;
    }


    const result = useMemo(() => {
        return expensiveCalculation(num)
    }, [num]);

    return (
        <div className=' h-screen  flex flex-col gap-4 justify-center items-center'>
            <input type="text" value={num} onChange={(e) => setNum(e.target.value)} name="" id="" />
            <div className='flex gap-3'>
                <button onClick={decre} className=' bg-red-100 text-red-800 rounded-full px-5 py-2'>
                    Decrement
                </button>
                <p className='text-4xl font-bold '> {count},  result =  {result}</p>
                <button onClick={incre} className='bg-green-100 text-green-800 rounded-full px-5 py-2'>
                    Increment
                </button>
            </div>
            <div>
                <input className='border outline-none rounded-full px-5 py-2' onChange={(e) => setValue(e.target.value)} value={value} type="number" name="value" id="value" />
                <button onClick={incrementByValue} className='bg-blue-100 text-blue-800 rounded-full px-5 py-2'>Add</button>
            </div>
        </div>
    )
}

export default Counter