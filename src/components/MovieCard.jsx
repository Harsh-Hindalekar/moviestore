import React from "react";
import '../css/MovieCard.css'

function MovieCard({movie}){
    function onClickHandler(){
        alert("clicked")
    }
    return<div className="movie-card">
        <div className="movie-poster">
            <img src={movie.url} alt={movie.Title} />
            <div className="movie-ovberlay">
                <button className="like-btn" onClick={onClickHandler}>🩷</button>
            </div>
        </div>
        <div className="movie-info">
            <h3>{movie.title}</h3>
            <p>{movie.release_date}</p>
        </div>
    </div>  
}

export default MovieCard