// frontend/src/App.js
import React, { useState } from 'react';
import EmployeeList from './components/EmployeeList';
import EmployeeForm from './components/EmployeeForm';

function App() {
  const [selected, setSelected] = useState(null);
  const [refresh, setRefresh] = useState(false);

  return (
    <>
      <EmployeeForm selected={selected} onSuccess={() => { setSelected(null); setRefresh(!refresh); }} />
      <EmployeeList key={refresh} onEdit={setSelected} />
    </>
  );
}

export default App;
