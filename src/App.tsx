function App() {
  const yes = () => {
    alert("That's good");
  };

  const no = () => {
    alert("Oh no!");
  };

  return (
    <div className="App">
      <h1>Welcome!!!</h1>
      <h2>Are you okay?</h2>

      <button onClick={yes}>Yes</button>
      <button onClick={no}>No</button>
    </div>
    
  );
}

export default App;