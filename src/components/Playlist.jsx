import SongCard from './SongCard';

function Playlist({ songs, totalSongs, onDeleteSong, onUpdateSong }) {

  if (songs.length === 0) {
    return (
      <div>
        {totalSongs === 0 ? (
          <p>No songs in the playlist yet.</p>
        ) : (
          <p>No songs match your search or filter.</p>
        )}
      </div>
    );
  }

  return (
    <div>
      {songs.map((song) => (
        <SongCard
          key={song.id}
          song={song}
          onDeleteSong={onDeleteSong}
          onUpdateSong={onUpdateSong}
        />
      ))}
    </div>
  );
}

export default Playlist;