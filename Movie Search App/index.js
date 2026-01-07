let apiKey = "3ccd9150"

function Search(){
    console.log ("Searching...");

    let movieName = document.getElementById("movie").value;
    
    console.log(movieName) 

    let url = "http://www.omdbapi.com/?apikey="+apiKey+"&t="+movieName;

    console.log(url)

    let httpRequest = new XMLHttpRequest();

    httpRequest.open("GET",url);

    httpRequest.responseType = "json";

    httpRequest.send();

    httpRequest.onload = function() {
        let movie = httpRequest.response
        console.log(movie)

        document.getElementById("title").innerText=movie.Title;
        document.getElementById("poster").src=movie.Poster;
        document.getElementById("plot").innerText=movie.Plot;
        document.getElementById("director").innerText=movie.Director;
    }



}