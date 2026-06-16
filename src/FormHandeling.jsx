import React, {useState} from 'react'

const FormHandeling = () => {
    const [name,setName] = useState("");
    console.log(e)
    setName(e.target.value)
  return (
    <div>
        <input type="text" placeholder = "enter name"
        onChange={handle.Change} />
        setName(e.target.value)
        <h2>Hello,{name}</h2>
    </div>
  );
}


export default FormHandeling