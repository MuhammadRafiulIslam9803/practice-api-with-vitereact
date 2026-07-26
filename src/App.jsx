
import { Suspense } from 'react'
import './App.css'
import Users from './Users'

const fetchUser = async () => {
  const res = await fetch('https://jsonplaceholder.typicode.com/users')
  const data = await res.json()
  return data
}
function App() {
  const usersData = fetchUser();

  return (
    <>
      <Suspense fallback={<div>Loading...</div>}>
        <Users usersData={usersData}></Users>
      </Suspense>
    </>
  )
}

export default App
