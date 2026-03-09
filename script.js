const urlInput = document.getElementById('urlInput');
const loadBtn = document.getElementById('loadBtn');
const playlist = document.getElementById('playlist');
const playerDiv = document.getElementById('player');
const playPauseBtn = document.getElementById('playPauseBtn');
const nextBtn = document.getElementById('nextBtn');
const loopCheckbox = document.getElementById('loopCheckbox');

let songs = [];
let currentSongIndex = -1;
let widget = null;

loadBtn.addEventListener('click', () => {
    const urls = urlInput.value.split('\n').map(url => url.trim()).filter(url => url);
    songs = urls;
    displayPlaylist();
    if (songs.length > 0) {
        playSong(0);
    }
});

function displayPlaylist() {
    playlist.innerHTML = '';
    songs.forEach((song, index) => {
        const songDiv = document.createElement('div');
        songDiv.className = 'song';
        songDiv.textContent = `Song ${index + 1}`;
        songDiv.addEventListener('click', () => playSong(index));
        playlist.appendChild(songDiv);
    });
}

function playSong(index) {
    currentSongIndex = index;
    const url = songs[index];
    playerDiv.innerHTML = `<iframe width="100%" height="300" scrolling="no" frameborder="no" allow="autoplay" src="https://w.soundcloud.com/player/?url=${encodeURIComponent(url)}&color=%23bb92bf&auto_play=false&hide_related=false&show_comments=true&show_user=true&show_reposts=false&show_teaser=true&visual=true"></iframe>`;
    widget = SC.Widget(playerDiv.querySelector('iframe'));
    widget.bind(SC.Widget.Events.READY, () => {
        widget.bind(SC.Widget.Events.FINISH, () => {
            if (loopCheckbox.checked) {
                widget.seekTo(0);
                widget.play();
            } else {
                playNextSong();
            }
        });
    });
    playPauseBtn.textContent = 'Pause';
}

playPauseBtn.addEventListener('click', () => {
    if (widget) {
        widget.isPaused((paused) => {
            if (paused) {
                widget.play();
                playPauseBtn.textContent = 'Pause';
            } else {
                widget.pause();
                playPauseBtn.textContent = 'Play';
            }
        });
    }
});

nextBtn.addEventListener('click', () => {
    playNextSong();
});

function playNextSong() {
    if (songs.length > 0) {
        currentSongIndex = (currentSongIndex + 1) % songs.length;
        playSong(currentSongIndex);
    }
}