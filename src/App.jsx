
import { Suspense } from 'react'
import './App.css'
import Users from './Users'
import Countries from './Components/Countries/Countries'

const fetchUser = async () => {
  const res = await fetch('https://jsonplaceholder.typicode.com/users')
  const data = await res.json()
  return data
}
const fetchCountries = async () => {
  const res = await fetch('https://github.com/ProgrammingHero1/rest-countries-data/blob/main/coutries.JSON')
  const data = await res.json()
  return data
}
function App() {
  const usersData = fetchUser();
  const countriesData = fetchCountries();

  return (
    <>
      <Suspense fallback={<div>Loading...</div>}>
        <Countries countriesData={countriesData}></Countries>
      </Suspense>
      <Suspense fallback={<div>Loading...</div>}>
        <Users usersData={usersData}></Users>
      </Suspense>
    </>
  )
}

export default App
