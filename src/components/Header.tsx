import React, { useContext } from 'react'
import type { User } from '../typs'
import { userContext, themeContext } from '../App'





export default function Header( ) {
   const user = useContext(userContext)
  const { theme, toggleTheme } = useContext(themeContext);
  return (
    <>
    <div>Helo {user.name}</div>
      <div>Theme is: {theme ? "Light" : "Dark"}</div>
      <button onClick={toggleTheme}>Toggle</button>
    </>
    
  )
}
