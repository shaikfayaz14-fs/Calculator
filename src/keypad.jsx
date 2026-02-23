import "./App.css"
function Keypad({Display,Process,Cancel,Userclear})
{
    return(
        <div id="cc">
            <div id="row">
                <button onClick={()=>{Cancel()}}>AC</button>
                <button onClick={()=>{Userclear()}}>DEL</button> 
                <button onClick={()=>{Display("%")}}>%</button>
                <button onClick={()=>{Display("/")}}>/</button> 
            </div>
             <div id="row">
                <button onClick={()=>{Display("7")}}>7</button>
                <button onClick={()=>{Display("8")}}>8</button> 
                <button onClick={()=>{Display("9")}}>9</button>
                <button onClick={()=>{Display("*")}}>*</button>
            </div>
             <div id="row">
                <button onClick={()=>{Display("4")}}>4</button>
                <button onClick={()=>{Display("5")}}>5</button> 
                <button onClick={()=>{Display("6")}}>6</button>
                <button onClick={()=>{Display("-")}}>-</button>
            </div>
             <div id="row">
                <button onClick={()=>{Display("1")}}>1</button>
                <button onClick={()=>{Display("2")}}>2</button> 
                <button onClick={()=>{Display("3")}}>3</button>
                <button onClick={()=>{Display("+")}}>+</button>
            </div>
               <div id="row">
                <button onClick={()=>{Display("00")}}>00</button>
                <button onClick={()=>{Display("0")}}>0</button> 
                <button onClick={()=>{Display(".")}}>.</button>
                <button onClick={()=>{Process()}}>=</button>
            </div>
        </div>
    )
}
export default Keypad