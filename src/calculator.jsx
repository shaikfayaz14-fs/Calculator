import { useState } from "react"
import Keypad from "./keypad"
import "./App.css"
function Calculator()
{
    let[cvalue,update] = useState("")
    function Display(val)
    {
        update(cvalue+val)
    }
    function Process()
    {
        let eq=eval(cvalue)
        update(eq)
    }
    function Cancel()
    {
        update("")
    }
    function Userclear()
      {
        let newvalue=cvalue.slice(0,-1)
        update(newvalue)
      }
    return(
        <div>
            <input type="text" id="aa" value={cvalue}></input>
            <Keypad Display={Display} Process={Process} Cancel={Cancel } Userclear={Userclear}/>
        </div>
    )
}
export default Calculator