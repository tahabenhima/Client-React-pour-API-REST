import React, { useState, useEffect } from 'react';
import CompteForm from './components/CompteForm';
import CompteList from './components/CompteList';
import axios from 'axios';
import API_BASE_URL from './Config';

function App() {
  const [comptes, setComptes] = useState([]);
  useEffect(() => {
    axios.get(`${API_BASE_URL}/comptes`)
      .then(response => setComptes(response.data))
      .catch(error => console.error(error));
  }, []);
  const addCompte = (compte) => {
    setComptes(prev => [...prev, compte]);
  };

  return (
    <div className="container mt-4">
      <h1>Gestion des Comptes</h1>
      <CompteForm onAdd={addCompte} />
      <CompteList comptes={comptes} />
    </div>
  );
}

export default App;
