import { useDispatch, useSelector } from "react-redux";
import "./App.css";
import { decrement, increment, incrementByAmount, reset } from "./features/counter/counterSlice";
import { useState } from "react";

function App() {
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();
  const [amount, setAmount] = useState();
  function handleIncrementClick() {
    dispatch(increment());
  }
  function handleDecrementClick() {
    dispatch(decrement());
  }
  function handleResetClick() {
    dispatch(reset());
  }
  function handleIncrementAmountClick(){
    dispatch(incrementByAmount(amount))
  }
  return (
    <div>
      <button onClick={handleIncrementClick}>+</button>
      <p>count:{count}</p>
      <button onClick={handleDecrementClick}>-</button>
      <br />
      <br />
      <button onClick={handleResetClick}>reset</button>
      <br />
      <br />
      <input
        type="Number"
        value={amount}
        placeholder="Enter Number"
        onChange={(e) => setAmount(e.target.value)}
      />
      <br />
      <br />
      <button onClick={handleIncrementAmountClick}>Inc By Amount</button>
    </div>
  );
}

export default App;
