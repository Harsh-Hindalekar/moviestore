import MovieCard from "../components/MovieCard"
import { useState } from "react"
import '../css/movieCard.css'

function Home(){
    const[searchQuery , setSearchQuerry] = useState("");
    const movies =[
        {id:1, title:"inception", release_date:"2010"},
        {id:2, title:"Dhurandhar", release_date:"2025"},
        {id:3, title:"Dhurandhar2", release_date:"2025"},
        {id:4, title:"Narnia 1",release_date:"2005"},
        {id:5, title:"Harry Potter 1",release_date:"2001"}
    ]
    const searchbar=(e)=>{
        e.preventDefault()
        alert(searchQuery)
    }
    return(
        <div className="home">
            <form onSubmit={searchbar} className="Search-form">
                <input type="text" 
                placeholder="search for movies.." 
                className="search-input"
                value={searchQuery}
                onChange={(e)=>setSearchQuerry(e.target.value)}
                />
                <button type="submit" className="search-btn">Search</button>
            </form>
            <div className="movie-grid" >
                {movies.map((movie)=>(
                    //movie.title.toLocaleLowerCase().startsWith(searchQuery) && (ytr siad he will show how to do it using api this is without api search the movie shows the content logic)
                    (<MovieCard movie={movie} key={movie.id}/>)
                ))}
            </div>
        </div>
    )
}

export default Home
