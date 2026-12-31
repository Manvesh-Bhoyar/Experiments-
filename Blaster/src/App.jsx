import { useState } from 'react';

function App() {

  let [count,SetCount] = useState(0);

  // let count = 0;

  function incrasenumber() {
    count++;
    SetCount(count);
    // const para = document.querySelector('p');
    // para.textContent = `Counter: ${count}`;
  }

  return (
    <>
    <p>Counter = {count}</p>
    <button onClick={incrasenumber}>Increase</button>
    </>
  )

}

export default App;