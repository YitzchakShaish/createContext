import React, { useContext } from 'react'
import type { User } from '../typs'
import { userContext } from '../App'









export default function Profile( ) {
     const user = useContext(userContext)
  return (
    <div>{user.role}</div>
  )
}