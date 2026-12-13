import { useState } from 'react';

function SongCard({ song, onDeleteSong, onUpdateSong }) {

  const [isEditing, setIsEditing] = useState(false);

  const [title, setTitle] = useState(song.title);
  const [artist, setArtist] = useState(song.artist);
  const [duration, setDuration] = useState(song.duration);

  function handleUpdate(e) {
    e.preventDefault();

    if (!title.trim() || !artist.trim() || Number(duration) <= 0) {
      return;
    }

    const updatedSong = {
      ...song,
      title: title,
      artist: artist,
      duration: Number(duration)
    };

    onUpdateSong(song.id, updatedSong);
    setIsEditing(false);
  }

  const minutes = Math.floor(song.duration / 60);
  const seconds = song.duration % 60;

  return (
    <div>
      {isEditing ? (
        <form onSubmit={handleUpdate}>

          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <input
            value={artist}
            onChange={(e) => setArtist(e.target.value)}
          />

          <input
            type="number"
            min="1"
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
          />

          <button type="submit">Save</button>

          <button
            type="button"
            onClick={() => setIsEditing(false)}
          >
            Cancel
          </button>

        </form>
      ) : (
        <div>
          <h3>{song.title}</h3>
          <p>Artist: {song.artist}</p>

          <p>
            Duration: {minutes}:{String(seconds).padStart(2, '0')}
          </p>

          <button onClick={() => setIsEditing(true)}>
            Edit
          </button>

          <button onClick={() => onDeleteSong(song.id)}>
            Delete
          </button>
        </div>
      )}
    </div>
  );
}

export default SongCard;