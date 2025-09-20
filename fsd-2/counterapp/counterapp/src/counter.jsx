import react,{usestate} from "react";
function couter(){
    const[count,setcount] =usestate(0)
    const increment =()=>{
        setcount(count+1)

    }
    return {
        <div>

             <h1> counter:{count}</h1>
              <button onclick={increment}> increment </button>
               </div>
    }
}