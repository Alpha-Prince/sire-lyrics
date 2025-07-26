import {useState, useEffect } from "react";
import  axios  from "axios";
import { useSelector } from "react-redux";
import { Error, Loader, SongCard } from '../components';
import {useGetSongsByCountryQuery} from '../redux/services/shazamCore'



const AroundYou = () => {
     const [country, setCountry] = useState('');
     const [loading, setLoading] = useState(true);
     const { activeSong, isPlaying } = useSelector((state) => state.player);

     const { data, isFetching, error} = useGetSongsByCountryQuery(country);
    console.log(country)

     useEffect(() => {
    axios.get(`https://geo.ipify.org/api/v2/country?apiKey=at_PAxXwnQnLJLUiAw3LoNwqcS94APej&ipAddress=154.161.150.59`)
    .then((res) => setCountry(res?.data?.location?.country))
    .catch((err) => console.log(err))  
    .finally(() => setLoading(false));
}, [country]);

    if(isFetching && loading) return <Loader title="Loading Songs Around You" />
    if(error && country) return <Error />
    
return (
    <div className="flex flex-col">
        <h2 className="font-bold text-white text-left mt-4 mb-10">
             Around You  <span className="font-black"> {country} </span></h2>
        <div className="flex flex-wrap sm:justify-start justify-center gab-8">
            {data?.map((song, i)=> {
                <SongCard
                key={song.id}
                song={song}
                data={data}
                activeSong={activeSong}
                isPlaying={isPlaying}
                i={i}
            /> 
            })}
        </div>
    </div>
    )
    
};

export default AroundYou;
