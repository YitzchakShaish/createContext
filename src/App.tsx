import 'bootstrap/dist/css/bootstrap.min.css';
import { createContext, useState } from 'react'

import './App.css'
import type { User } from './typs'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import Profile from './components/Profile'



export const themeContext = createContext<{
  theme: boolean;
  toggleTheme: () => void;
}>({
  theme: true,
  toggleTheme: () => { },
});
export const userContext = createContext<User>({
  name: "",
  role: "",
  email: ""
});




function App() {

  const [theme, setTheme] = useState(true); // true = light, false = dark

  function toggleTheme() {
    setTheme((prev) => !prev);

  }
  const currentUser: User = {
    name: "yitzchak",
    role: "solider",
    email: "y350380350@gmail.com"
  }



  return (
    <>
      <userContext.Provider value={currentUser} >
        <themeContext.Provider value={{ theme, toggleTheme }}>
          <Header />
      <Sidebar ></Sidebar>
        <Profile ></Profile>
        </themeContext.Provider>
      </userContext.Provider>


      {theme && <p>Theme</p>}
      <div className={`card ${theme ? 'bg-light text-dark' : 'bg-dark text-light'} mt-3`}>
        <div className="card-body">Hello {theme ? 'Light' : 'Dark'} Mode</div>
      </div>
    </>
  )
}



export default App
