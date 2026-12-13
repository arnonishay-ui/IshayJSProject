import { useState } from 'react';
import Playlist from './components/Playlist';
import AddSong from './components/AddSong';

// פונקציית עזר להמרת שניות לדקות ושניות
function formatDuration(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;

  return `${minutes}:${String(seconds).padStart(2, '0')}`;
}

function App() {

  const [songs, setSongs] = useState([
    {
      id: 1,
      title: "Locked out of Heaven",
      artist: "Bruno Mars",
      duration: 233
    },
    {
      id: 2,
      title: "Poker Face",
      artist: "Lady Gaga",
      duration: 237
    },
    {
      id: 3,
      title: "Livin' la Vida Loca",
      artist: "Ricky Martin",
      duration: 243
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [durationFilter, setDurationFilter] = useState('all');

  function addSong(newSong) {
    setSongs([...songs, newSong]);
  }

  function deleteSong(id) {
    setSongs(songs.filter(song => song.id !== id));
  }

  function updateSong(id, updatedSong) {
    setSongs(songs.map(song =>
      song.id === id ? updatedSong : song
    ));
  }

  // חיפוש וסינון שירים
  const filteredSongs = songs.filter(song => {

    const matchesSearch = song.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    let matchesDuration = true;

    if (durationFilter === 'short') {
      matchesDuration = song.duration < 180;
    }

    if (durationFilter === 'medium') {
      matchesDuration =
        song.duration >= 180 && song.duration <= 240;
    }

    if (durationFilter === 'long') {
      matchesDuration = song.duration > 240;
    }

    return matchesSearch && matchesDuration;
  });

  // חישוב משך הפלייליסט כולו
  const totalDuration = songs.reduce(
    (total, song) => total + song.duration,
    0
  );

  return (
    <div>
      <h1>SpotIshay</h1>

      <AddSong onAddSong={addSong} />

      <h2>Search Songs</h2>

      <input
        type="text"
        placeholder="Search by song title..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <h2>Filter by Duration</h2>

      <select
        value={durationFilter}
        onChange={(e) => setDurationFilter(e.target.value)}
      >
        <option value="all">All Songs</option>
        <option value="short">Short (under 3 minutes)</option>
        <option value="medium">Medium (3-4 minutes)</option>
        <option value="long">Long (over 4 minutes)</option>
      </select>

      <h2>Playlist Duration</h2>

      <p>
        Total Duration: {formatDuration(totalDuration)}
      </p>

      <Playlist
        songs={filteredSongs}
        totalSongs={songs.length}
        onDeleteSong={deleteSong}
        onUpdateSong={updateSong}
      />
    </div>
  );
}

export default App;