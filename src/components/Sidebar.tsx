import { useContext } from 'react'
import { UserContext } from '../App'



export default function Sidebar( ) {
    const {email} = useContext(UserContext)
  return (
    <div><strong>my email is: </strong>
    {email}</div>
  )
}