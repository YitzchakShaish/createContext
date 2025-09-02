import  { useContext } from 'react'
import { UserContext } from '../App'




export default function Profile( ) {
     const {role} = useContext(UserContext)
  return (
    <>
    <div>
      <strong>my role is: </strong>{role}</div>
    </>
  )
}