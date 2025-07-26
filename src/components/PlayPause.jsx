import {FaPauseCircle, FaPlayCircle} from 'react-icons/fa'


const PlayPause = ({ isPlaying, activesong, song, handlePause, handlePlay }) => (
  isPlaying && activesong?.attributes?.name === song.attributes?.name ? (
    <FaPauseCircle
      className='text-gray-300 '
      onClick={handlePause}
       
    />
  ) : (
    <FaPlayCircle
      className='text-gray-300'
      onClick={handlePlay} 
    />
  )
);

export default PlayPause;