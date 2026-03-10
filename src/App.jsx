import { useState, useEffect } from 'react';

const App = () => {
  const [list, setList] = useState([]); 

  useEffect(() => {
    fetch('https://digi-api.com/api/v1/digimon?pageSize=10') 
      .then(res => res.json())
      .then(data => setList(data.content)); 
  }, []); 

  const deleteItem = (id) => setList(list.filter(d => d.id !== id)); 

  return (
    <main>
      <h1>Digimon List</h1>
            {list.map(d => (
        <div key={d.id}>
          <img src={d.image} alt={d.name} width="50" />
          <span>{d.name}</span>
          <button onClick={() => deleteItem(d.id)}>Eliminar</button>
        </div>
      ))}
    </main>
  );
};

export default App;