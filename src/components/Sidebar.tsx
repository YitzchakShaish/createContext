import React, { useContext } from 'react'
import type { User } from '../typs'
import { userContext } from '../App'







export default function Sidebar( ) {
    const user = useContext(userContext)
  return (
    <div>{user.email}</div>
  )
}