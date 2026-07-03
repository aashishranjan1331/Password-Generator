import { useState, useCallback, useEffect,useRef } from "react";
import "./App.css";

function App() {
  const [length, setLength] = useState(8);
  const[number, setNumber] = useState(false);
  const [characters, setCharacters] = useState(false);
  const [password, setPassword] = useState("");

  const generatePassword = useCallback(() => {
    let pass = "";
    let str =
      "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

    if (characters) {
      str += "@#$%^&*";
    }
    if(number) {
      str += "0123456789";
    }
    for (let i = 0; i < length; i++) {
      const char = Math.floor(Math.random() * str.length);
      pass += str.charAt(char);
    }

    setPassword(pass);
  }, [length, characters, number]);

  useEffect(() => {
    generatePassword();
  }, [generatePassword]);

  return (
    <>
   <div className="bg-gray-800 my-10 mx-auto w-full max-w-2xl p-5 rounded-2xl">
      <h3 className="text-2xl font-bold mb-4 text-white">Password Generator </h3>
      
        <input className="bg-amber-50 text-black  w-70 " type="text" value={password} readOnly />
        <button className="bg-blue-500 hover:bg-blue-700 text-white  border-blue-700 " onClick={() => 
          useRef(navigator.clipboard.writeText(password))}>
          Copy
        </button>
      
     <div className="flex -row items-center justify-center gap-4 mt-4">
        <div className=" text-white ">
        Length {length}
      </div>
       <input
       className ="text-white"
          type="range"
          min={4}
          max={20}
          value={length}
          onChange={(e) => setLength(Number(e.target.value))}
        />
    

      <div className=" text-white">
        <input
          type="checkbox"
          checked={characters}
          onChange={(e) => setCharacters(e.target.checked)}
        />
        Characters
      </div>
      <div className=" text-white">
        <input
          type="checkbox"
          checked={number}
          onChange={(e) => setNumber(e.target.checked)}
        />
        Numbers
      </div>
      </div>
      </div>
    </>
  );
}

export default App;