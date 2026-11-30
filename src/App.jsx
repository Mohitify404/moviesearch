import "./App.css";
import { useState } from "react";

const App=()=>{
  const[search,setsearch]=useState("");
  const[res,setres]=useState(null);
  const[err,seterr]=useState("");
  const[load,setload]=useState(true);

 async function searchMovie(e){
e.preventDefault();
let api="bf13cc16"
let url = `https://www.omdbapi.com/?apikey=${api}&s=${encodeURIComponent(search)}`;
try{
  const res=await fetch(url);
  if(!res.ok) throw new Error('movie not found');
  const data=await res.json();
  setres(data.Search);
}
catch(err){seterr(err.message)}
finally{
setload(false);
}

  }
  return(<>
  
  <div className="container">Movie search here
  <form onSubmit={searchMovie}>
    <input type="search" value={search} onChange={(e)=>setsearch(e.target.value)}/>
    <button>search</button>
  </form>
  <div classNmae="movielist">

  { res && res.map((val) => (
  <div key={val.imdbID}>
    <h3>{val.Title}</h3>
    <p>{val.Year}</p>
    <img src={val.Poster} alt={val.Title} />
  </div>
))}
  </div>

  </div>
  </>)
}

export default App;