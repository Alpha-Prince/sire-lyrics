import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import PlayPause from './PlayPause';
import { playPause, setActiveSong } from '../redux/features/playerSlice';

const SongCard = ({ song, activeSong, isPlaying, data, i }) => {
  const dispatch = useDispatch();

  const handlePauseClick = () => {
    dispatch(playPause(false));
  };

  const handlePlayClick = () => {
    dispatch(setActiveSong({ song, data, i }));
    dispatch(playPause(true));
  };

  return (
    <div className='flex flex-col w-[250px] p-4 bg-white/5 bg-opacity-80 backdrop-blur-sm animate-slideup rounded-lg cursor-pointer'>
      <div className="relative w-full h-56 group">
        <div className={`absolute inset-0 flex justify-center items-center bg-opacity-50 group-hover:flex ${activeSong?.attributes?.name === song.attributes?.name ? 'flex bg-opacity-70' : 'hidden'}`}>
          <PlayPause 
            song={song}
            handlePlay={handlePlayClick}
            handlePause={handlePauseClick}
            isPlaying={isPlaying}
            activeSong={activeSong}
          />
        </div>
        <img
          src={song.attributes?.artwork?.url || song.images.coverart} 
          alt="song_img"
          className="w-full h-full object-cover rounded-lg"
        />
      </div>
      <div className="mt-4 flex flex-col">
        <p className='font-semibold text-lg text-white truncate'>
          <Link to={`/songs/${song?.id}`}>
            {song.attributes?.name || song.title} 
          </Link>
        </p>
        <p className='text-sm truncate text-gray-300 mt-1'>
          <Link to={song.attributes?.artists || song.artists ? `/artists/${song?.attributes?.artists[0]?.adamid}`  || `/artists/${song.artists[0].adamid}` : '/top-artists'}>
            {song.attributes?.albumName || song.subtitle}
          </Link>
        </p>
      </div>
    </div>
  );
};

export default SongCard;
