// 1. 노래 데이터 (실제 파일명과 똑같이 수정하세요!
const data = [
    { 
        title: "아무노래", 
        artist: "ZICO", 
        img_src: "./album0.png", // 앨범 사진 주소
        mp3_src: "./mp3/music0.mp3"  // 노래 파일 주소
    },
    { 
        title: "Rich man", 
        artist: "에스파", 
        img_src: "./album1.png", 
        mp3_src: "./mp3/music1.mp3" 
    },
    { 
        title: "Dubidubidu", 
        artist: "Christell", 
        img_src: "./album2.png", 
        mp3_src: "./mp3/music2.mp3" 
    },
    { 
        title: "Sweet but Psycho", 
        artist: "Ava Max", 
        img_src: "./album3.png", 
        mp3_src: "./mp3/music3.mp3" 
    }
];

const main_album_art = document.querySelector(".main-album-art"); // TV 내부 이미지 (HTML에 클래스 확인 필요)
const song_info_text = document.querySelector(".song-title"); 
const cds = document.querySelectorAll(".cd"); 
const cd_imgs = document.querySelectorAll(".cd img"); 
const music = document.querySelector(".music"); 

// 3. 현재 상태 관리 (뇌)
// 처음 페이지 열릴 때 TV에 표시될 노래 번호 (0번: 아무노래)
let playing_index = 0; 
// 하단 대기열에 들어갈 노래 번호들 (1, 2, 3번 노래)
let cassette_list = [1, 2, 3]; 

// 4. 화면을 업데이트하는 함수 (렌더링)
function renderPage() {
    // [TV 영역 업데이트]
    if (data[playing_index]) {
        if (main_album_art) main_album_art.src = data[playing_index].img_src;
        song_info_text.innerText = `${data[playing_index].title} - ${data[playing_index].artist}`;
        music.src = data[playing_index].mp3_src;
    }

    // [하단 리스트 업데이트]
    cassette_list.forEach((data_idx, i) => {
        if (cd_imgs[i] && data[data_idx]) {
            cd_imgs[i].src = data[data_idx].img_src;
        }
    });
}

// 5. 클릭 이벤트: 하단 CD를 누르면 발생하는 일
cds.forEach((item, index) => {
    item.addEventListener("click", () => {
        // [맞바꾸기 로직]
        const current_playing = playing_index;   // 지금 TV에 있던 번호 기억
        playing_index = cassette_list[index];    // 클릭한 CD를 TV로 올림
        cassette_list[index] = current_playing;  // TV에 있던 번호를 클릭한 자리로 보냄
        
        // [화면 갱신 및 재생]
        renderPage();   
        
        // 브라우저 정책상 사용자가 페이지를 한 번이라도 클릭한 후에 play()가 작동합니다.
        music.play().catch(e => console.log("재생 오류:", e));
    });
});

function renderPage() {
    // [TV 영역 업데이트]
    if (data[playing_index]) {
        // 1. TV 프레임 뒤에 있는 이미지 태그의 주소를 현재 노래의 앨범 아트로 변경!
        if (main_album_art) {
            main_album_art.src = data[playing_index].img_src;
        }

        // 2. 제목과 가수 텍스트 변경
        song_info_text.innerText = `${data[playing_index].title} - ${data[playing_index].artist}`;
        
        // 3. 노래 소스 변경
        music.src = data[playing_index].mp3_src;
    }
    
    // ... 하단 CD 업데이트 로직
}




// 6. 페이지가 처음 열렸을 때 화면 세팅
renderPage();