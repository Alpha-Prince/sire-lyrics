import { useNavigate } from "react-router-dom";

const ArtistCard = ({ song, track }) => {
  const navigate = useNavigate();

  return (
    <div 
      className="flex flex-col w-[250px] p-4 bg-white/5 bg-opacity-80 backdrop-blur-sm animate-slideup cursor-pointer"
      onClick={() => navigate(`/artist/${song?.relationships?.artists?.data[0]?.id}`)}
    >
      <img 
        src={track?.attributes?.artwork?.url} 
        alt={`${track?.attributes?.artistName || "Artist"} cover`}
        className="w-full h-56 rounded-lg"
      />
      <p className="mt-4 font-bold text-lg text-white truncate">
        {track?.attributes?.artistName}
      </p>
    </div>
  );
};

export default ArtistCard;
