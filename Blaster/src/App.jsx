
function App() {

  let count = 0;

  function incrasenumber() {
    count++;
    const para = document.querySelector('p');
    para.textContent = `Counter: ${count}`;
  }

  return (
    <>
    <p>Counter = {count}</p>
    <button onClick={incrasenumber}>Increase</button>
    </>
  )

}

export default App;