import { useState } from 'react';

export default function BMICalc() {
  const [w, setW] = useState(''), [h, setH] = useState(''), [bmi, setBmi] = useState(null);

  const calc = () => {
    const m = h / 100, val = (w / (m * m)).toFixed(2);
    setBmi(`${val} (${val < 18.5 ? 'Underweight' : val < 25 ? 'Normal' : val < 30 ? 'Overweight' : 'Obese'})`);
  };

  return (
    <div>
      <input placeholder="kg" onChange={e => setW(e.target.value)} />
      <input placeholder="cm" onChange={e => setH(e.target.value)} />
      <button onClick={calc}>BMI</button>
      {bmi && <p>{bmi}</p>}
    </div>
  );
}
