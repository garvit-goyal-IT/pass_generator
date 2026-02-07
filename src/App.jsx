import { useCallback, useState , useEffect} from 'react'
import './App.css'

function App() {
  
  const [password,setPassword]= useState('')
  const [length,setlength]= useState(6)
  const [numberAllowed, setnumberAllowed]= useState(false)
  const [charAllowed, setcharAllowed]=useState(false)

  const passwordGenerator=useCallback(()=>{
    let pass=""
    let str="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"

    if(numberAllowed) str+= "1234567890"
    if(charAllowed)  str+= "()*&^%$#@!{}"

    for(let i=1;i<=length;i++){
      const char=Math.floor(Math.random() * str.length + 1)
      pass+= str.charAt(char)
    }

    setPassword(pass)
  },[length,numberAllowed,charAllowed,setPassword])

    useEffect(()=>{
      passwordGenerator()
    }, [charAllowed,numberAllowed,passwordGenerator,length])

    const copyPasswordToClipboard= useCallback(()=>{
      window.navigator.clipboard.writeText(password)
      console.log(password)
    },[password])

  return (
    <>
      <div className='w-full mx-auto max-w-md shadow-md rounded-lg my-10 px-8 py-8 bg-gray-800 text-white'>
        <h1 className='text-white text-center my-3'> PASSWORD GENERATOR </h1>
        <div className='flex shadow rounded-lg overflow-hidden mb-4'>
          <input type='text'
            value={password}
            placeholder='Password'
            className='outline-none bg-gray-400 w-full py-1 px-3'
            readOnly
          ></input>
          <button
            className='hover:bg-sky-700 px-3 text-white bg-sky-500'
            onClick={copyPasswordToClipboard}>
            copy
          </button>
        </div>
        <div className='flex text-sm gap-x-2'>
          <div className='flex item-center gap-x-1'>
            <span className="after:ml-0.5 after:text-red-500 after:content-['*']">LENGTH</span>
            <input type='range'
              min={6}
              max={50}
              value={length}
              onChange={(e) => { setlength(e.target.value) }}
            ></input>
            <label>{length}</label>
          </div>
          <div className='flex items-center gap-x-1'>
            <input type='checkbox'
              defaultChecked={numberAllowed}
              id='numberInput'
              onChange={() => {
                setnumberAllowed((prev) => !prev)
              }}
            ></input>
            <label>Numbers</label>
          </div>
          <div className='flex items-center gap-x-1'>
            <input type='checkbox'
              defaultChecked={charAllowed}
              id='charInput'
              onChange={() => {
                setcharAllowed((prev) => !prev)
              }}
            ></input>
            <label>Characters</label>
          </div>

        </div>
      </div>
    </>
  )
} 

export default App
