import { useState } from 'react'
import { useFetch } from './useFetch'

function App() {
  const [url, setUrl] = useState(null)

  const { data } = useFetch({
    url,
  })

  console.log('App rendering...')

  return (
    <div
      style={{
        padding: '4rem',
      }}
    >
      <h1>Hello</h1>
      <div>{JSON.stringify(data)}</div>
      <div>
        <button onClick={() => setUrl('/bobby.json')}>Bobby</button>
        <button onClick={() => setUrl('/diddy.json')}>Diddy</button>
      </div>
    </div>
  )
}

export default App
