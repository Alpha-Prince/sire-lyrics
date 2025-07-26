import { Link } from 'react-router-dom';

const DetailsHeader = ({ artistid, artistData, songData }) => {
  return (
    <div className="relative w-full flex flex-col">
      <div className="w-full bg-gradient-to-l from-transparent to-black sm:h-48 h-28">
        <div className="absolute inset-0 flex items-center">
          <img
            src={artistid ? songData?.attributes?.artwork?.url : "cover art"}
            alt={songData?.attributes?.name || "cover art"}
            className="sm:h-40 h-28 rounded-full object-cover"
          />
          <div className="ml-5">
            <p className='font-bold sm:text-3xl text-xl text-white'> 
              {artistid && artistData?.artists?.[artistid]?.attributes?.name
                ? artistData.artists[artistid].attributes.name
                : songData?.attributes?.name}
            </p>       
            {!artistid && (
              <Link to={songData?.relationships?.artists?.data?.[0]?.id 
                ? `/artist/${songData.relationships.artists.data[0].id}` 
                : '#'}>
                <p className='text-base text-gray-400 mt-2'>
                  {songData?.attributes?.artistName}
                </p>
              </Link>
            )}
            <p className='text-base text-gray-400 mt-2'>
              {artistid 
                ? artistData?.artists?.[artistid]?.attributes?.genreNames[0] 
                : songData?.genres?.primary}
            </p>
          </div>
        </div>
      </div>
      <div className="w-full sm:h-44 h-24" />
    </div>
  );
};

export default DetailsHeader;
