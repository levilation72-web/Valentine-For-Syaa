document.addEventListener("DOMContentLoaded", function () {

    let current = "menu";

    function openPage(id){
        document.getElementById(current).classList.remove("active");
        document.getElementById(id).classList.add("active");
        current = id;
    }

    function goBack(){
        openPage("menu");
    }

    function backFromVideo(){
        openPage("passwordPage");
    }

    function checkPassword(){
        let pass = document.getElementById("password").value;

        if(pass === "Thasya"){
            openPage("ending");
        }else{
            alert("Password salah 😜");
        }
    }

    window.openPage = openPage;
    window.goBack = goBack;
    window.checkPassword = checkPassword;
    window.backFromVideo = backFromVideo;

    // ===== BACKGROUND SLIDESHOW =====
    const backgrounds = ["1.jpg","2.jpg","3.jpg","4.jpg","5.jpg"];
    let bgIndex = 0;

    function changeBackground(){
        document.body.style.backgroundImage =
            "url('" + backgrounds[bgIndex] + "')";
        bgIndex = (bgIndex + 1) % backgrounds.length;
    }

    changeBackground();
    setInterval(changeBackground, 5000);

    // ===== MUSIC PLAYLIST =====
    const songs = ["lagu1.mp3","lagu2.mp3","lagu3.mp3"];
    let songIndex = 0;
    const audio = document.getElementById("music");

    function playSong(){
        audio.src = songs[songIndex];
        audio.play();
    }

    audio.addEventListener("ended", function(){
        songIndex = (songIndex + 1) % songs.length;
        playSong();
    });

    window.startMusic = function(){
        if(audio.paused){
            playSong();
        }
    }

    // ===== VIDEO AUTO PAUSE MUSIC =====
    const video = document.getElementById("myVideo");

    video.addEventListener("play", function(){
        audio.pause();
    });

    video.addEventListener("pause", function(){
        audio.play();
    });

    video.addEventListener("ended", function(){
        audio.play();
    });

});
