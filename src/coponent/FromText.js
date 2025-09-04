//From with use State
import { useState } from "react";

const FromText = () => {
    const [name,setName] = useState('');
    
    const fromHandler = (evnt) => {
       event.preventDefault(); //ป้องกันการรีเฟรชหน้าเว็บ
        alert('Neme :' +name);
    }
    return (
        <div>
            <from onSubmis={fromHandler}>
                <input type="text" onChange={e=>setName(e.target.value)}/>
                <input type="submis" value='submis'/>
            </from>
        </div>
    )
}
export default FromText;