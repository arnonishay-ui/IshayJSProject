import { useState } from 'react';

function AddSong({ onAddSong }) {

  const [title, setTitle] = useState('');
  const [artist, setArtist] = useState('');
  const [duration, setDuration] = useState('');

  function handleSubmit(e) {
    e.preventDefault();

    if (!title || !artist || !duration) {
      return;
    }

    const newSong = {
      id: Date.now(),
      title: title,
      artist: artist,
      duration: Number(duration)
    };

    onAddSong(newSong);

    setTitle('');
    setArtist('');
    setDuration('');
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add a New Song</h2>

      <input
        type="text"
        placeholder="Song title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        type="text"
        placeholder="Artist"
        value={artist}
        onChange={(e) => setArtist(e.target.value)}
      />

      <input
        type="number"
        placeholder="Duration in seconds"
        value={duration}
        onChange={(e) => setDuration(e.target.value)}
        min="1"
      />

      <button type="submit">Add Song</button>
    </form>
  );
}

export default AddSong;