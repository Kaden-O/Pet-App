import {useState, useEffect} from 'react';
import './App.css'

function App() {

  const [pets, setPets] = useState([]);
  const [adoptedCount, setAdoptedCount] = useState(0);
  const [newName, setNewName] = useState('');
  const [newType, setNewType] = useState('');

  useEffect(() => {
    setTimeout(() =>{
      setPets([
        { id: 1, name: 'Moon', type: 'Dog'},
        { id: 2, name: 'Armpit', type: 'Cat'},
        { id: 3, name: 'Magnet', type: 'Cat'},
        { id: 4, name: 'Joker', type: 'Rabbit'}
      ])
    }, 1000)
  }, []);

  return (
    <div>
      <h1>Adopt a Pet 🐾</h1>
      <h2>Total Pets Adopted: {adoptedCount}</h2>
      <ul>
        {pets.map((pet) => (
          <li key={pet.id}>
            {pet.name} the {pet.type}
            <button onClick={() => setAdoptedCount(adoptedCount + 1)}>Adopt</button>
            <button style={{ backgroundColor: 'crimson'}} onClick={() => setPets(pets.filter(p => p.id !== pet.id))}>Remove</button>
          </li>
        ))}
      </ul>
      <form onSubmit={(e) => {
        e.preventDefault();
        const newPet = {
          id: pets.length + 1,
          name: newName,
          type: newType,
        };
        setPets([...pets, newPet]);
        setNewName('');
        setNewType('');
      }}>
        <input type="text" placeholder='Pet Name' value={newName} onChange={(e) => setNewName(e.target.value)} required/>
        <input type="text" placeholder='Pet Type' value={newType} onChange={(e) => setNewType(e.target.value)} required/>
        <button type='submit'>Add Pet</button>
      </form>
    </div>
  )
}

export default App