document.addEventListener("DOMContentLoaded", () => {
  
    let musics = [
        { src: "viski.mp3", music_isn: "viski" },
        { src: "cat.mp3", music_isn: "cat" },
        { src: "shiri.mp3", music_isn: "shiri" }
    ];

    function loaded(index) {
        audio.src = musics[index].src;
    }

    let music_name = document.querySelector(".music_n");
    let audio = document.querySelector(".audio_1");
    let next = document.querySelector(".next");
    let play_pause = document.querySelector(".play_pause");
    let prev = document.querySelector(".prev");
    let index = 0;

    play_pause.addEventListener("click", () => {
        if (audio.paused) {
            audio.play();
            play_pause.textContent = "||";
        } else {
            audio.pause();
            play_pause.textContent = ">";
        }
    });

    next.addEventListener("click", () => {
        index = (index + 1) % musics.length;
        loaded(index);
        audio.play();
    });

    prev.addEventListener("click", () => {
        index = (index - 1 + musics.length) % musics.length;
        loaded(index);
        audio.play();
    });

    loaded(index);
});























