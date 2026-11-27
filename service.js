const pages = [
    { id: 'p1', title: 'Servise', subtitle: 'Seriously good services for your unserious vacation', img: 'images/service.jpg' },
    { id: 'p2', title: '<i class="fa-solid fa-person-hiking"></i> Hiking', subtitle: 'Hiking in Egypt is the perfect "mental escape," swapping screens for epic mountain trails and scenic summits that make every step worth it.<center><br><button>Read More</button></center>', img: 'images/hiking.jpg' },
    { id: 'p3', title: '<i class="fa-brands fa-fly"></i> Flying', subtitle: 'Flying over Egypt offers the ultimate bird s-eye view, from the timeless Pyramids to the surreal turquoise waters of the Red Sea.<center><br><button>Read More</button></center>', img: 'images/flying.jpg' },
    { id: 'p4', title: '<i class="bi bi-headset-vr"></i> Diving', subtitle: 'Diving in Egypt is a breathtaking journey into vibrant underwater kingdoms, where kaleidoscopic reefs and ancient shipwrecks tell tales beneath crystal-clear Red Sea waves.<center><br><button>Read More</button></center>', img: 'images/diving.jpg' },
    { id: 'p5', title: '<i class="fa-solid fa-mountain"></i>Climbing', subtitle: 'Climbing in Egypt is an adrenaline-fueled challenge, scaling rugged desert peaks and majestic sandstone canyons that test your strength against the raw beauty of nature.<center><br><button>Read More</button></center>', img: 'images/climbing.jpg' },
    { id: 'p6', title: '<i class="fa-regular fa-star"></i> Stargazing', subtitle: 'Stargazing in Egypt is a transcendent experience, where the absence of city lights in the vast desert reveals a cosmic tapestry of ancient constellations that have guided travelers for millennia<center><br><button>Read More</button></center>', img: 'images/stars.jpg' },
    { id: 'p7', title: '<i class="bi bi-geo-alt-fill"></i> Destination', subtitle: 'Exploring destinations in Egypt is like stepping through a portal in time, where every landscape—from hidden desert oases to ancient riverside temples—offers a unique, soul-stirring discovery.<center><br><button>Read More</button></center>', img: 'images/destination.jpg' },
    { id: 'p8', title: '<i class="bi bi-camera2"></i> Photography', subtitle: 'Photography in Egypt is an artistic quest to capture the intersection of ancient history and golden light, turning every temple wall and desert sunset into a timeless masterpiece.<center><br><button>Read More</button></center>', img: 'images/photo.jpeg' },
    { id: 'p9', title: '<i class="bi bi-cash-coin"></i> Get best price', subtitle: 'Unlock the wonders of Egypt for less with our exclusive travel deals, where premium adventures meet the best prices in the market.<center><br><button>Read More</button></center>', img: 'images/gold.jpg' }
];

const container = document.getElementById('pages-container');

pages.forEach((p, index) => {
    const div = document.createElement('div');
    div.className = `page ${index === 0 ? 'active' : ''}`;
    div.id = p.id;
    // هنا يتم تطبيق المسار الجديد كخلفية
    div.style.backgroundImage = `url('${p.img}')`;
    
    let buttons = `<div class="btn-container">`;
    if (index > 0) buttons += `<button onclick="goToPage('p${index}')">Back</button>`;
    if (index < pages.length - 1) buttons += `<button onclick="goToPage('p${index + 2}')">next</button>`;
    buttons += `</div>`;
    
    div.innerHTML = `<h1>${p.title}</h1>
    <center><h3 style="width=600px">${p.subtitle}</h3></center>
    <br>

    ${buttons}`;
    container.appendChild(div);
});

function goToPage(pageId) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.classList.add('active');
    }
}