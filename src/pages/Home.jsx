import { useEffect, useState } from "react"
import MovieCard from "../components/MovieCard"
import { getPopularMoview, getSearcgMoview } from "../services/api"
import "../css/Home.css"

const movies = [
    { id: 1, title: "titanic", release_Date: "2023", url: " " },
    { id: 2, title: "jawan", release_Date: "2023", url: " " },
    { id: 3, title: "damal", release_Date: "2023", url: " " },
    { id: 4, title: "fire", release_Date: "2023", url: " " },
    { id: 5, title: "titanic", release_Date: "2023", url: " " }
]

const Home = () => {
    const [searchQuery, setSearchQuery] = useState(" ")
    const[movies,setMovies]=useState([])
    const[error,setError]=useState(null)
    const[loading,setLoading]=useState(true)


    useEffect(()=>{
        const loadPopularMovie=async()=>{
            try{
                const popularmovie=await getPopularMoview()
                setMovies(popularmovie)
            }catch(error){
                setError("failed to load moview")
                console.log(error);
                
            }finally{
                setLoading(false)
            }
        }
        loadPopularMovie()

    },[])

    const  handleSearch=async(e) =>{
        e.preventDefault();
        if(!searchQuery.trim())return
        try{
            const searchM=await getSearcgMoview()
            setMovies(searchM)

        }
        catch(err){
            console.log(err)
            setError("Faild to search")

        }
    

    setSearchQuery("")
    }
    if(loading)return <p>loading....</p>


    return (
        <div>
            <form onSubmit={handleSearch}>
                <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
                <button type="submit"> Search</button>
            </form>
            <div className="MovieContainer">
                {movies.map((movie) =>
                   (
                        <MovieCard movie={movie} key={movie.id} />
                    ))}
            </div>


        </div>
    )
}

export default Home
