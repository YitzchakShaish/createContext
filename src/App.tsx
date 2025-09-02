import 'bootstrap/dist/css/bootstrap.min.css';
import { createContext, useState } from 'react'

import './App.css'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import Profile from './components/Profile'
import type { User } from './types';



export const ThemeContext = createContext<{
  theme: boolean;
  toggleTheme: () => void;
}>({
  theme: true,
  toggleTheme: () => { },
});
export const UserContext = createContext<User>({
  name: "",
  role: "",
  email: ""
});
const currentUser: User = {
  name: "yitzchak",
  role: "solider",
  email: "y350380350@gmail.com"
}




function App() {

  const [theme, setTheme] = useState(true); // true = light, false = dark

  function toggleTheme() {
    setTheme((prev) => !prev);
  }

  return (
    <>
      <UserContext.Provider value={currentUser} >
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
          <Header />
          <Sidebar ></Sidebar>
          <Profile ></Profile>
        </ThemeContext.Provider>
      </UserContext.Provider>

      <div className={`card ${theme ? 'bg-light text-dark' : 'bg-dark text-light'} mt-3`}>
        <div className="card-body">Hello {theme ? 'Light' : 'Dark'} Mode</div>
      </div>
    </>
  )
}

export default App
