import { useState } from 'react';
import './App.css';

function App() {
  let [name, setName]= useState("");
  let [age, setAge] = useState("");

  const [submittedName, setSubmittedName] = useState("");
  const [submittedAge, setSubmittedAge] = useState("")

  const handleSubmit = (e) =>{
    e.preventDefault();
    
    setSubmittedName(name);
    setSubmittedAge(age);

    setName("");
    setAge("");
  };
  return (
    <div className='container'>
      <h2>Form</h2>
      <form onSubmit={handleSubmit}>

        <input type='text' id='name' value={name} placeholder='Enter your name...' onChange={(e) => setName(e.target.value)}/><br/><br/>
      
        <input type='text' id='age' value={age} placeholder='Enter your age...'  onChange={(e) => setAge(e.target.value)}/><br/><br/>

        <button type='submit'>Submit</button>
      </form>

      {submittedName && (
        <div className='output_container'>
          <p><strong>Name:</strong> {submittedName}</p>
          <p><strong>Age:</strong> {submittedAge}</p>
        </div>
      )}
    </div>
  );
}

export default App;
