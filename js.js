const students = [
    { name: "NURILLOYEV MUHAMMAD", course: "Tezkor 'Kompyuter savodxonligi' kursi", rating: 5, img: "https://sensorika.uz/uploads/posts/2025-12/medium/1765945812_photo_1_2025-12-17_09-26-40.jpg" },
    { name: "NAZAROV ELBEK", course: "'FRONT-END' 49-guruh bitiruvchisi", rating: 4, img: "https://sensorika.uz/uploads/posts/2025-12/medium/1765339656_photo_83_2025-12-10_08-48-52.jpg" },
    { name: "ILHOMOV HASAN", course: "'FRONT-END' 49-guruh bitiruvchisi", rating: 4, img: "https://sensorika.uz/uploads/posts/2025-12/medium/1765339066_photo_5_2025-12-10_08-48-54.jpg" },
    { name: "DEHQONOV RAVSHANBEK", course: "'FRONT-END' 49-guruh bitiruvchisi", rating: 3, img: "https://sensorika.uz/uploads/posts/2025-12/medium/1765339419_photo_41_2025-12-10_08-48-52.jpg" },
    { name: "ERKINOV KOMRON", course: "'FRONT-END' 46-guruh bitiruvchisi", rating: 5, img: "https://sensorika.uz/uploads/posts/2025-10/medium/1759732303_photo_18_2025-10-06_11-12-08.jpg" },
     { name: "XOLMURODOV ASLIDDIN", course: "'FRONT-END' 46-guruh bitiruvchisi", rating: 3, img: "https://sensorika.uz/uploads/posts/2025-09/medium/1758780289_photo_5_2025-09-25_11-00-47.jpg" },
      { name: "SAYDULLYEV ASADBEK", course: "'FRONT-END' 46-guruh bitiruvchisi", rating: 5, img: "https://sensorika.uz/uploads/posts/2025-08/medium/1755155047_photo_2_2025-08-14_12-02-06.jpg" },
      { name: "HAKIMOV AZIZBEK", course: "'FRONT-END' 46-guruh bitiruvchisi", rating: 4, img: "https://sensorika.uz/uploads/posts/2025-05/medium/1748702284_photo_35_2025-05-31_19-12-24.jpg" },
      { name: "RAMAZONAVA MOXINA", course: "'FRONT-END' 46-guruh bitiruvchisi", rating: 5, img: "https://sensorika.uz/uploads/posts/2025-05/medium/1748701440_photo_47_2025-05-31_19-12-24.jpg" },
      { name: "YORKULOV AKBAR", course: "'FRONT-END' 46-guruh bitiruvchisi", rating: 5, img: "https://sensorika.uz/uploads/posts/2025-05/medium/1748088531_photo_5_2025-05-24_17-07-04.jpg" },
      { name: "BARATOV MUHAMMAD", course: "'FRONT-END' 46-guruh bitiruvchisi", rating: 5, img: "https://sensorika.uz/uploads/posts/2025-04/medium/1745902986_photo_3_2025-04-29_10-02-25.jpg" },
      { name: "ERKINOV KOMRON", course: "'FRONT-END' 46-guruh bitiruvchisi", rating: 3, img: "https://sensorika.uz/uploads/posts/2025-02/medium/1740029783_photo_40_2025-02-20_10-03-41.jpg" },
      { name: "AKRAMQULOV SARDOR", course: "'FRONT-END' 46-guruh bitiruvchisi", rating: 5, img: "https://sensorika.uz/uploads/posts/2025-02/medium/1740029904_photo_45_2025-02-20_10-03-41.jpg" },
      { name: "BEKPULATOVA SHABNAM", course: "'FRONT-END' 46-guruh bitiruvchisi", rating: 4, img: "https://sensorika.uz/uploads/posts/2025-12/medium/1764669213_photo_3_2025-12-02_14-49-53.jpg" },
      { name: "RAXIMOV BOBUR", course: "'FRONT-END' 46-guruh bitiruvchisi", rating: 5, img: "https://sensorika.uz/uploads/posts/2025-02/medium/1740552083_photo_32_2025-02-26_11-28-31.jpg" },
];

const authLink = document.getElementById('authLink');
const loginView = document.getElementById('loginView');
const mainView = document.getElementById('mainView');
const searchArea = document.getElementById('searchArea');
const gridBox = document.getElementById('gridBox');

let logged = false;

// Kartochkalarni chiqarish
function showCards() {
    gridBox.innerHTML = students.map(s => `
        <div class="card">
            <div class="card-header"><img src="${s.img}"><div class="ribbon">NEW</div></div>
            <div class="card-body">
                <h3>${s.name}</h3>
                <p>${s.course}</p>
                <div class="stars">${'<i class="fas fa-star"></i>'.repeat(s.rating)}</div>
            </div>
        </div>
    `).join('');
}

// Navbardagi tugma bosilganda
authLink.onclick = (e) => {
    e.preventDefault();
    if (logged) {
        logged = false;
        authLink.innerText = "SHAXSIY KABINET";
        authLink.className = "red-txt";
    } else {
        mainView.style.display = "none";
        searchArea.style.display = "none";
        loginView.style.display = "flex";
    }
};

// Kirish tugmasi
document.getElementById('entryBtn').onclick = () => {
    const user = document.getElementById('uName').value;
    const pass = document.getElementById('uPass').value;

    if (user === "admin" && pass === "admin123") {
        logged = true;
        authLink.innerText = "Log out";
        authLink.className = "blue-txt";
        
        loginView.style.display = "none";
        mainView.style.display = "block";
        searchArea.style.display = "flex";

        // Formani tozalash
        document.getElementById('uName').value = "";
        document.getElementById('uPass').value = "";
    }
    // Xato bo'lsa hech narsa qilmaydi, alert chiqmaydi
};

// Orqaga qaytish
document.getElementById('exitBtn').onclick = () => {
    loginView.style.display = "none";
    mainView.style.display = "block";
    searchArea.style.display = "flex";
};

showCards();