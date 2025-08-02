 
import './App.css';
import Main from './Components/Main';
import NavBar from './Components/NavBar';
import {BrowserRouter as Router, Route,Routes} from 'react-router-dom'
import AddMember from './Components/AddMember';
import { useState } from 'react';

function App() {
  const[sortoption,setSort] = useState('')
  const[filter, setfilter] = useState('')
  return (
    <div className="App">
      <Router>
            <NavBar setSort={setSort} setfilter={setfilter} />
            <Routes>
              <Route path='/' element={<Main sortoption={sortoption} filter ={filter} />} />
              <Route path='/addmember' element={<AddMember/>}/>
            </Routes>
      </Router>
      
    </div>
  );
}

export default App;
