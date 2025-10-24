import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { decrement, increment, reset } from './redux/counterSlice'
import { useState } from 'react'


const Counter = () => {
  const [amount, setAmount] = useState(0)
  const { count } = useSelector(state => state.counterReducer)
  const dispatch = useDispatch()

  const handleIncrementAmount = () => {
    if (amount) {
      // dispatch action
      dispatch(incrementByAmount(+amount))
    } else {
      alert("Please Enter a Amount........")
    }
  }

  return (
    <div>
      <div className="border rounded p-5 text-center">
        <h1 style={{ fontSize: "100px" }}>{count}</h1>
        <div style={{ width: "500px" }} className="d-flex justify-content-between my-5">
          <button className="btn btn-success"
            onClick={() => dispatch(decrement())}>
            Decrement
          </button>
          <button className="btn btn-danger" onClick={() => dispatch(reset())}>
            Reset
          </button>
          <button className="btn btn-warning"
            onClick={() => dispatch(increment())}>
            Increment
          </button>
        </div>
        <div className="d-flex justify-content-between align-items-center">
          <input type="text" placeholder="Enter the amount to be incremented" className="form-control" />
          <button
            onClick={handleIncrementAmount} className="btn btn-primary ms-3">
          Incremnt by Amount
        </button>
      </div>
    </div>
    </div >
  )
}

export default Counter