import { useState } from 'react'
import './App.css'
import Subject from './components/Subject'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className='card'>
          <h1>profile</h1>
          <p>นางสาว ปทิตตา แจ่มเล็ก</p>
          <h1>address</h1>
          <p>29/4 หมู่ 3 อำเภอ นครชัยศรี ตำบล ศรีษะทอง จังหวัด นครปฐม 73120</p>
         <Subject/>
      </div>
    </>
  )
}

export default App
