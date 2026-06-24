const wonders = [
    { 
        id: 'SHAHI KILA', 
        name: 'शाही किला (राजकीय गढ़)', 
        location: 'बुरहानपुर, मध्य प्रदेश, भारत', 
        yearBuilt: '16वीं शताब्दी ईस्वी', 
        details: 'शाही किला बुरहानपुर में एक राजसी महल था, जो ताप्ती नदी के पूर्व में स्थित था। ...', 
        imageUrl: 'kila.png' 
    },
    { 
        id: 'RENUKA MATA', 
        name: 'रेणुका माता मंदिर', 
        location: 'ताप्ती नदी के पास, बुरहानपुर, भारत', 
        yearBuilt: 'प्राचीन स्थल', 
        details: 'ताप्ती नदी के पास स्थित रेणुका माता को समर्पित एक पूजनीय मंदिर। ...', 
        imageUrl: 'renuka.jpg' 
    },
    { 
        id: 'GURUDWARA', 
        name: 'गुरुद्वारा बड़ी संगत', 
        location: 'बुरहानपुर, मध्य प्रदेश, भारत', 
        yearBuilt: '17वीं शताब्दी ईस्वी', 
        details: 'एक अत्यंत महत्वपूर्ण सिख तीर्थस्थल, जो गुरु नानक देव जी और गुरु गोबिंद सिंह जी दोनों की यात्राओं की याद दिलाता है। ...', 
        imageUrl: 'gurudwara.jpg' 
    }
];

// --- CONTENT RENDER FUNCTIONS ---

function renderHomePage() {
    return `
        <div class="text-center py-16 px-4">
            <h1 class="text-5xl md:text-6xl font-extrabold text-white mb-4">बुरहानपुर के ऐतिहासिक चमत्कारों का अन्वेषण करें</h1>
            <p class="text-lg md:text-xl text-gray-400 mb-12 max-w-3xl mx-auto">
                बुरहानपुर की वास्तुशिल्प और आध्यात्मिक विरासत को एक श्रद्धांजलि। अधिक जानने के लिए नीचे दिए गए किसी भी स्थल पर क्लिक करें!
            </p>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            ${wonders.map(w => `
                <div class="card p-6 rounded-xl shadow-2xl">
                    <img src="${w.imageUrl}" onerror="this.src='https://placehold.co/600x400/1a202c/ffffff?text=छवि+नहीं+मिली';" alt="${w.name}" class="w-full h-48 object-cover rounded-lg mb-4 shadow-md border border-gray-600">
                    <h2 class="text-2xl font-bold text-white mb-2">${w.name}</h2>
                    <p class="text-gray-400 text-sm mb-4">${w.location}</p>
                    <button onclick="showPage('${w.id}')" class="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition duration-200 shadow-lg hover:shadow-blue-500/50">
                        और जानें
                    </button>
                </div>
            `).join('')}
        </div>
    `;
}

function renderTeamPage() {
    return `
        <div class="text-center py-12">
            <h1 class="text-5xl font-extrabold text-white mb-6">हमारी टीम</h1>
            <div class="flex flex-wrap justify-center gap-8">
                <div class="w-64 card p-6 rounded-xl shadow-lg">
                    <img src="krishna.jpg" class="w-24 h-24 rounded-full mx-auto mb-4 border-4 border-blue-500">
                    <h3 class="text-xl font-semibold text-white">कृष्णा राजपूत</h3>
                    <p class="text-gray-400 text-sm">परियोजना प्रमुख</p>
                </div>
                <div class="w-64 card p-6 rounded-xl shadow-lg">
                    <img src="https://placehold.co/100x100/161b22/ffffff?text=D" class="w-24 h-24 rounded-full mx-auto mb-4 border-4 border-blue-500">
                    <h3 class="text-xl font-semibold text-white">डिम्पल</h3>
                    <p class="text-gray-400 text-sm">सामग्री क्यूरेटर</p>
                </div>
            </div>
        </div>
    `;
}

function renderWonderPage(w) {
    return `
        <div class="bg-gray-800 p-8 rounded-2xl shadow-2xl border border-gray-700">
            <div class="flex flex-col lg:flex-row gap-8">
                <div class="lg:w-1/2">
                    <img src="${w.imageUrl}" onerror="this.src='https://placehold.co/600x400/1a202c/ffffff?text=छवि+नहीं+मिली';" class="w-full object-cover rounded-xl shadow-xl mb-4">
                </div>
                <div class="lg:w-1/2 text-gray-300">
                    <h1 class="text-5xl font-extrabold text-white mb-4">${w.name}</h1>
                    <p class="text-lg text-blue-400 mb-6 font-semibold">${w.location}</p>
                    <p class="mb-6">काल: ${w.yearBuilt}</p>
                    <p>${w.details}</p>
                    <button onclick="showPage('home')" class="mt-4 bg-gray-600 hover:bg-gray-700 text-white py-2 px-6 rounded-lg">← होम पर वापस</button>
                </div>
            </div>
        </div>
    `;
}

// --- NAV + PAGE LOGIC ---

const contentDiv = document.getElementById('content');
const navLinksDiv = document.getElementById('nav-links');

function initNav() {
    navLinksDiv.innerHTML = wonders.map(w => `
        <a href="#${w.id}" class="wonder-link text-gray-300 px-2 py-2 rounded-md text-sm" data-page="${w.id}" onclick="showPage('${w.id}'); return false;">
            ${w.name.split(' ')[0]}
        </a>
    `).join('');
    document.querySelector('a[href="#home"]').dataset.page = 'home';
    document.querySelector('a[href="#about"]').dataset.page = 'about';
}

function showPage(pageId) {
    let contentHtml = '';
    if(pageId==='home') contentHtml = renderHomePage();
    else if(pageId==='about') contentHtml = renderTeamPage();
    else {
        const w = wonders.find(x=>x.id===pageId);
        if(w) contentHtml = renderWonderPage(w);
    }
    contentDiv.innerHTML = contentHtml;

    // active nav
    document.querySelectorAll('.wonder-link').forEach(link=>{
        link.classList.remove('active-link','text-white');
        link.classList.add('text-gray-300');
        if(link.dataset.page===pageId){
            link.classList.add('active-link','text-white');
            link.classList.remove('text-gray-300');
        }
    });
    window.scrollTo(0,0);
}

window.onload = ()=>{
    initNav();
    const hash = window.location.hash.substring(1);
    if(hash==='about') showPage('about');
    else if(wonders.find(w=>w.id===hash)) showPage(hash);
    else showPage('home');
};

window.addEventListener('hashchange', ()=>{
    const hash = window.location.hash.substring(1);
    if(hash==='about') showPage('about');
    else if(wonders.find(w=>w.id===hash)) showPage(hash);
    else showPage('home');
});
