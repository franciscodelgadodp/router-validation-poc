import { useState } from 'react'
import * as valid from 'us-bank-account-validator';
import { isValidRoutingNumber } from './utils';
import './App.css'

function App() {
  const [routingNumber, setRoutingNumber] = useState('');
  const [error, setError] = useState(null);
  
  const [routingNumber2, setRoutingNumber2] = useState('');
  const [error2, setError2] = useState(null);

  const handleChange = (e) => {
    const value = e.target.value;
    console.log('value', value);
    setRoutingNumber(value);

    // Optional live feedback using isPotentiallyValid
    const { isPotentiallyValid } = valid.routingNumber(value);
    if (!isPotentiallyValid && value.length > 0) {
      setError('Routing number cannot be valid.');
    } else {
      setError(null);
    }
  };

  const handleBlur = () => {
    const { isValid } = valid.routingNumber(routingNumber);
    if (!isValid && routingNumber.trim() !== '') {
      setError('Please enter a valid US routing number.');
    } else {
      setError(null);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { isValid } = valid.routingNumber(routingNumber);
    if (!isValid) {
      setError('Routing number is invalid.');
      return;
    }
    // proceed with your POC submit logic
    alert('Routing OK, submit: ' + routingNumber);
  };


  const handleChange2 = (e) => {
    const value = e.target.value;
    console.log('value', value);
    setRoutingNumber2(value);

    // Optional live feedback using isPotentiallyValid
    const isValid = isValidRoutingNumber(value);
    if (!isValid && value.length > 0) {
      setError2('Routing number cannot be valid.');
    } else {
      setError2(null);
    }
  };

  const handleBlur2 = () => {
    const isValid = isValidRoutingNumber(routingNumber2);
    if (!isValid && routingNumber2.trim() !== '') {
      setError2('Please enter a valid US routing number.');
    } else {
      setError2(null);
    }
  };

  const handleSubmit2 = (e) => {
    debugger
    e.preventDefault();
    const isValid = isValidRoutingNumber(routingNumber2);
    if (!isValid) {
      setError2('Routing number is invalid.');
      return;
    }
    // proceed with your POC submit logic
    alert('Routing OK, submit: ' + routingNumber);
  };


  return (
    <>
      <div>
        <h2>Routing number validator with library</h2>
        <form className="form-container" onSubmit={handleSubmit}>
          <div className="input-container">
            <label>Routing number</label>
            <input
              value={routingNumber}
              onChange={handleChange}
              onBlur={handleBlur}
              maxLength={9} />
          </div>
          {error && <div style={{ color: 'red' }}>{error}</div>}
          <button type="submit">Submit</button>
        </form>
      </div>
      <div className="validator-container">
        <h2>Routing number validator with custom function</h2>
        <form className="form-container" onSubmit={handleSubmit2}>
          <div className="input-container">
            <label>Routing number</label>
            <input
              value={routingNumber2}
              onChange={handleChange2}
              onBlur={handleBlur2}
              maxLength={9} />
          </div>
          {error2 && <div style={{ color: 'red' }}>{error2}</div>}
          <button type="submit">Submit</button>
        </form>
      </div>
    
    </>
  )
}

export default App
