
import SongBar from './SongBar';

const RelatedSongs = ({ data, isPlaying, activeSong, handlePauseClick, handlePlayClick, artistid }) => (
  <div className='flex flex-col'>
    <h1 className='font-bold text-3xl text-white'>Related Songs</h1>
    <div className="mt-6 flex flex-col w-full">
      {data?.map((song, i) => (
        <SongBar 
          key={`${song.id}-${artistid}`}
          artistid={artistid}
          i={i}
          song={song}
          isPlaying={isPlaying}
          activeSong={activeSong}
          handlePause={() => handlePauseClick(song, i)}
          handlePlay={() => handlePlayClick(song, i)} 
        />
      ))}
    </div>
  </div>
);

export default RelatedSongs;
