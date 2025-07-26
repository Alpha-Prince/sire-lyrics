import { useParams } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { DetailsHeader, Error, Loader, RelatedSongs } from "../components";
import { setActiveSong, playPause } from '../redux/features/playerSlice';
import { useGetSongsDetailsQuery, useGetSongsRelatedQuery } from "../redux/services/shazamCore";

const SongDetails = () => {
    const dispatch = useDispatch();
    const { songid } = useParams();
    const { activeSong, isPlaying } = useSelector((state) => state.player);
    const { data: songData, isFetching: isFetchingSongDetails } = useGetSongsDetailsQuery({ songid });
    const { data, isFetching: isFetchingRelatedSongs, error } = useGetSongsRelatedQuery({ songid });

    const handlePauseClick = () => {
        dispatch(playPause(false));
    };

    const handlePlayClick = (song, i) => {
        dispatch(setActiveSong({ song, data, i }));
        dispatch(playPause(true));
    };

    // Loader and error handling
    if (isFetchingSongDetails || isFetchingRelatedSongs) return <Loader title="Searching song details" />;
    if (error) return <Error />;

    return (
        <div className="flex flex-col">
            <DetailsHeader 
                artistid={songData?.relationships?.artists?.data[0]?.id} // Pass the correct artist ID
                songData={songData}
            />
            <div className="mb-10">
                <h2 className="text-white text-3xl font-bold">Lyrics</h2>
                <div className="mt-5">
                    {songData?.sections?.find(section => section.type === 'LYRICS') // Ensure correct property access
                        ? songData.sections.find(section => section.type === 'LYRICS').text.map((line, i) => (
                            <p key={i} className="text-gray-400 text-base my-1">{line}</p> // Added key prop
                        )) 
                        : <p className="text-gray-400 text-base">Sorry, no lyrics found</p>}
                </div>
            </div>
            <RelatedSongs 
                data={data}
                isPlaying={isPlaying}
                activeSong={activeSong}
                handlePauseClick={handlePauseClick}
                handlePlayClick={handlePlayClick}
            />
        </div>
    );
};

export default SongDetails;
