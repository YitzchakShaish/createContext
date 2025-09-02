import  { useContext } from 'react'
import { UserContext, ThemeContext } from '../App'





export default function Header( ) {
   const user = useContext(UserContext)
  const { theme, toggleTheme } = useContext(ThemeContext);
  return (
    <>
    <div>Helo {user.name}</div>
      <div>Theme is: {theme ? "Light" : "Dark"}</div>
      <button onClick={toggleTheme}>Toggle</button>
    </>
    
  )
}
