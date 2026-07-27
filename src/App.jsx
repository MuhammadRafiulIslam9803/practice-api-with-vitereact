
import { Suspense, } from 'react'
import './App.css'
import Users from './Users'
import Countries from './Components/Countries/Countries'

const fetchUser = async () => {
  const res = await fetch('https://jsonplaceholder.typicode.com/users')
  const data = await res.json()
  return data
}
const fetchCountries = async () => {
  try {
    const res = await fetch(`https://raw.githubusercontent.com/mledoze/countries/master/countries.json`)
    const data = await res.json()
    return data
  } catch (error) {
    console.log(error)
  }
}
function App() {
  const usersData = fetchUser();
  const countriesData = fetchCountries();

  return (
    <>
      {/* <ErrorBoundary fallback={<div>Something went wrong</div>}>
      </ErrorBoundary> */}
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
