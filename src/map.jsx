import './App.css'
function Map({name,age,role}) {
   
    return(
        <div className="map">
            <br></br>
          
           <h1>name:{name}</h1>
          {age && <h1>age:{age}</h1>}
          
           {role && <h1>role:{role}</h1>}
        </div>
    )
}
export default Map