// Türkiye illeri verisi - HTML'deki gerçek harita için
const provinces = [
    { id: 'adana', name: 'Adana' },
    { id: 'adiyaman', name: 'Adiyaman' },
    { id: 'afyonkarahisar', name: 'Afyonkarahisar' },
    { id: 'agri', name: 'Ağri' },
    { id: 'amasya', name: 'Amasya' },
    { id: 'ankara', name: 'Ankara' },
    { id: 'antalya', name: 'Antalya' },
    { id: 'artvin', name: 'Artvin' },
    { id: 'aydin', name: 'Aydin' },
    { id: 'balikesir', name: 'Balikesir' },
    { id: 'bilecik', name: 'Bilecik' },
    { id: 'bingol', name: 'Bingöl' },
    { id: 'bitlis', name: 'Bitlis' },
    { id: 'bolu', name: 'Bolu' },
    { id: 'burdur', name: 'Burdur' },
    { id: 'bursa', name: 'Bursa' },
    { id: 'canakkale', name: 'Çanakkale' },
    { id: 'cankiri', name: 'Çankiri' },
    { id: 'corum', name: 'Çorum' },
    { id: 'denizli', name: 'Denizli' },
    { id: 'diyarbakir', name: 'Diyarbakir' },
    { id: 'edirne', name: 'Edirne' },
    { id: 'elazig', name: 'Elaziğ' },
    { id: 'erzincan', name: 'Erzincan' },
    { id: 'erzurum', name: 'Erzurum' },
    { id: 'eskisehir', name: 'Eskişehir' },
    { id: 'gaziantep', name: 'Gaziantep' },
    { id: 'giresun', name: 'Giresun' },
    { id: 'gumushane', name: 'Gümüşhane' },
    { id: 'hakkari', name: 'Hakkari' },
    { id: 'hatay', name: 'Hatay' },
    { id: 'icel', name: 'İçel' },
    { id: 'isparta', name: 'Isparta' },
    { id: 'istanbul', name: 'İstanbul' },
    { id: 'izmir', name: 'İzmir' },
    { id: 'kars', name: 'Kars' },
    { id: 'kastamonu', name: 'Kastamonu' },
    { id: 'kayseri', name: 'Kayseri' },
    { id: 'kirklareli', name: 'Kirklareli' },
    { id: 'kirsehir', name: 'Kirşehir' },
    { id: 'kocaeli', name: 'Kocaeli' },
    { id: 'konya', name: 'Konya' },
    { id: 'kutahya', name: 'Kütahya' },
    { id: 'malatya', name: 'Malatya' },
    { id: 'manisa', name: 'Manisa' },
    { id: 'kahramanmaras', name: 'Kahramanmaraş' },
    { id: 'mardin', name: 'Mardin' },
    { id: 'mugla', name: 'Muğla' },
    { id: 'mus', name: 'Muş' },
    { id: 'nevsehir', name: 'Nevşehir' },
    { id: 'nigde', name: 'Niğde' },
    { id: 'ordu', name: 'Ordu' },
    { id: 'rize', name: 'Rize' },
    { id: 'sakarya', name: 'Sakarya' },
    { id: 'samsun', name: 'Samsun' },
    { id: 'siirt', name: 'Siirt' },
    { id: 'sinop', name: 'Sinop' },
    { id: 'sivas', name: 'Sivas' },
    { id: 'tekirdag', name: 'Tekirdağ' },
    { id: 'tokat', name: 'Tokat' },
    { id: 'trabzon', name: 'Trabzon' },
    { id: 'tunceli', name: 'Tunceli' },
    { id: 'urfa', name: 'Şanliurfa' },
    { id: 'usak', name: 'Uşak' },
    { id: 'van', name: 'Van' },
    { id: 'yozgat', name: 'Yozgat' },
    { id: 'zonguldak', name: 'Zonguldak' },
    { id: 'aksaray', name: 'Aksaray' },
    { id: 'bayburt', name: 'Bayburt' },
    { id: 'karaman', name: 'Karaman' },
    { id: 'kirikkale', name: 'Kirikkale' },
    { id: 'batman', name: 'Batman' },
    { id: 'sirnak', name: 'Şirnak' },
    { id: 'bartin', name: 'Bartin' },
    { id: 'ardahan', name: 'Ardahan' },
    { id: 'igdir', name: 'Iğdir' },
    { id: 'yalova', name: 'Yalova' },
    { id: 'karabuk', name: 'Karabük' },
    { id: 'kilis', name: 'Kilis' },
    { id: 'osmaniye', name: 'Osmaniye' },
    { id: 'duzce', name: 'Düzce' }
];

// Seçili il bilgisi
let selectedProvince = null;
let provinceData = JSON.parse(localStorage.getItem('provinceData')) || {};

// Star rating functionality
function setupStarRating() {
    const stars = document.querySelectorAll('.star');
    const ratingText = document.querySelector('.rating-text');
    
    stars.forEach(star => {
        star.addEventListener('click', function() {
            const rating = parseInt(this.getAttribute('data-rating'));
            if (selectedProvince) {
                setRating(selectedProvince.id, rating);
            }
        });
        
        star.addEventListener('mouseenter', function() {
            const rating = parseInt(this.getAttribute('data-rating'));
            highlightStars(rating);
        });
        
        star.addEventListener('mouseleave', function() {
            if (selectedProvince) {
                const currentRating = provinceData[selectedProvince.id]?.rating || 0;
                highlightStars(currentRating);
            } else {
                resetStars();
            }
        });
    });
}

function setRating(provinceId, rating) {
    if (!provinceData[provinceId]) {
        provinceData[provinceId] = { images: [], notes: '', rating: 0 };
    }
    
    provinceData[provinceId].rating = rating;
    saveProvinceData();
    
    highlightStars(rating);
    updateRatingText(rating);
    
    showMessage(`Şehir ${rating} yıldızla puanlandı!`, 'info');
}

function highlightStars(rating) {
    const stars = document.querySelectorAll('.star');
    stars.forEach((star, index) => {
        const starRating = index + 1;
        if (starRating <= rating) {
            star.classList.add('active', 'rated');
        } else {
            star.classList.remove('active', 'rated');
        }
    });
}

function resetStars() {
    const stars = document.querySelectorAll('.star');
    stars.forEach(star => {
        star.classList.remove('active', 'rated');
    });
}

function updateRatingText(rating) {
    const ratingText = document.querySelector('.rating-text');
    if (rating === 0) {
        ratingText.textContent = 'Henüz puanlanmadı';
    } else {
        const ratingDescriptions = {
            1: 'Çok kötü',
            2: 'Kötü',
            3: 'Orta',
            4: 'İyi',
            5: 'Mükemmel'
        };
        ratingText.textContent = `${rating}/5 - ${ratingDescriptions[rating]}`;
    }
}

function loadRating(provinceId) {
    const rating = provinceData[provinceId]?.rating || 0;
    highlightStars(rating);
    updateRatingText(rating);
}

// Haritayı oluştur
function createMap() {
    // HTML'deki mevcut SVG haritasını kullan
    const svg = document.getElementById('svg-turkiye-haritasi');
    
    if (!svg) {
        console.error('SVG haritası bulunamadı!');
        return;
    }
    
    // SVG içindeki tüm g elementlerini bul (iller)
    const allProvinces = svg.querySelectorAll('g[id]');
    console.log(`SVG'de ${allProvinces.length} il elementi bulundu`);
    
    // Her il için tıklama olayı ekle
    allProvinces.forEach(provinceElement => {
        const provinceId = provinceElement.id;
        const provinceName = provinceElement.getAttribute('data-iladi') || provinceId;
        
        // İl elementine CSS sınıfı ekle
        provinceElement.classList.add('province');
        
        // Tıklama olayı ekle
        provinceElement.addEventListener('click', () => {
            const province = {
                id: provinceId,
                name: provinceName
            };
            selectProvince(province);
        });
        
        // Path elementine de tıklama olayı ekle
        const pathElement = provinceElement.querySelector('path');
        if (pathElement) {
            pathElement.addEventListener('click', (e) => {
                e.stopPropagation(); // Çift tıklamayı önle
                const province = {
                    id: provinceId,
                    name: provinceName
                };
                selectProvince(province);
            });
        }
    });
    
    console.log(`Toplam ${allProvinces.length} il için tıklama olayı eklendi`);
}

// İl seç
function selectProvince(province) {
    // Önceki seçimi temizle
    document.querySelectorAll('.province').forEach(p => p.classList.remove('selected'));
    
    // Yeni seçimi işaretle
    document.getElementById(province.id).classList.add('selected');
    
    selectedProvince = province;
    
    // Bilgi panelini güncelle
    updateInfoPanel();
    
    // Verileri yükle
    loadProvinceData(province.id);
}

// Bilgi panelini güncelle
function updateInfoPanel() {
    const cityName = document.getElementById('city-name');
    cityName.textContent = selectedProvince.name;
}

// İl verilerini yükle
function loadProvinceData(provinceId) {
    const data = provinceData[provinceId] || {};
    const cityNotes = document.getElementById('city-notes');
    const imagesContainer = document.getElementById('images-container');
    
    // Notları yükle
    cityNotes.value = data.notes || '';
    
    // Resimleri yükle
    displayImages(provinceId, imagesContainer);
    
    // Rating'i yükle
    loadRating(provinceId);
}

// Resimleri görüntüle
function displayImages(provinceId, container) {
    container.innerHTML = '';
    
    const data = provinceData[provinceId] || {};
    const images = data.images || [];
    
    if (images.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: #6c757d; grid-column: 1 / -1;">Henüz fotoğraf eklenmemiş</p>';
        return;
    }
    
    images.forEach((imageData, index) => {
        const imageItem = document.createElement('div');
        imageItem.className = 'image-item';
        
        const img = document.createElement('img');
        img.src = imageData.src;
        img.alt = `${selectedProvince.name} fotoğrafı`;
        
        const dateDiv = document.createElement('div');
        dateDiv.className = 'image-date';
        dateDiv.textContent = imageData.date || 'Tarih belirtilmemiş';
        
        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'delete-image';
        deleteBtn.innerHTML = '×';
        deleteBtn.title = 'Fotoğrafı sil';
        deleteBtn.onclick = () => deleteImage(provinceId, index);
        
        imageItem.appendChild(img);
        imageItem.appendChild(dateDiv);
        imageItem.appendChild(deleteBtn);
        
        container.appendChild(imageItem);
    });
}

// Resim sil
function deleteImage(provinceId, imageIndex) {
    if (confirm('Bu fotoğrafı silmek istediğinizden emin misiniz?')) {
        if (!provinceData[provinceId]) {
            provinceData[provinceId] = { images: [], notes: '', rating: 0 };
        }
        
        const images = provinceData[provinceId].images || [];
        images.splice(imageIndex, 1);
        provinceData[provinceId].images = images;
        
        saveProvinceData();
        displayImages(provinceId, document.getElementById('images-container'));
        showMessage('Fotoğraf silindi!', 'success');
    }
}

// Resim yükleme
function setupImageUpload() {
    const uploadBtn = document.getElementById('upload-btn');
    const imageUpload = document.getElementById('image-upload');
    const imageDate = document.getElementById('image-date');
    
    uploadBtn.addEventListener('click', () => {
        if (!selectedProvince) {
            showMessage('Önce bir il seçin!', 'error');
            return;
        }
        imageUpload.click();
    });
    
    imageUpload.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file && selectedProvince) {
            const reader = new FileReader();
            reader.onload = (e) => {
                const imageData = e.target.result;
                const date = imageDate.value || new Date().toISOString().split('T')[0];
                
                // Veriyi kaydet
                if (!provinceData[selectedProvince.id]) {
                    provinceData[selectedProvince.id] = { images: [], notes: '', rating: 0 };
                }
                if (!provinceData[selectedProvince.id].images) {
                    provinceData[selectedProvince.id].images = [];
                }
                
                provinceData[selectedProvince.id].images.push({
                    src: imageData,
                    date: date
                });
                
                saveProvinceData();
                displayImages(selectedProvince.id, document.getElementById('images-container'));
                
                // Formu temizle
                imageUpload.value = '';
                imageDate.value = '';
                
                showMessage('Fotoğraf başarıyla eklendi!', 'success');
            };
            reader.readAsDataURL(file);
        }
    });
}

// Notları kaydet
function setupNotesSaving() {
    const saveNotesBtn = document.getElementById('save-notes');
    const cityNotes = document.getElementById('city-notes');
    
    saveNotesBtn.addEventListener('click', () => {
        if (selectedProvince) {
            if (!provinceData[selectedProvince.id]) {
                provinceData[selectedProvince.id] = { images: [], notes: '', rating: 0 };
            }
            provinceData[selectedProvince.id].notes = cityNotes.value;
            saveProvinceData();
            
            // Başarı mesajı
            showMessage('Notlar kaydedildi!', 'success');
        }
    });
}

// Verileri localStorage'a kaydet
function saveProvinceData() {
    localStorage.setItem('provinceData', JSON.stringify(provinceData));
}

// Mesaj göster
function showMessage(message, type = 'info') {
    // Basit mesaj sistemi
    const messageDiv = document.createElement('div');
    messageDiv.textContent = message;
    messageDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#28a745' : type === 'error' ? '#dc3545' : '#17a2b8'};
        color: white;
        padding: 15px 20px;
        border-radius: 5px;
        z-index: 1000;
        animation: slideIn 0.3s ease;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    `;
    
    document.body.appendChild(messageDiv);
    
    setTimeout(() => {
        messageDiv.remove();
    }, 3000);
}

// CSS animasyonu ekle
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
`;
document.head.appendChild(style);

// Sayfa yüklendiğinde başlat
document.addEventListener('DOMContentLoaded', () => {
    createMap();
    setupImageUpload();
    setupNotesSaving();
    setupStarRating();
}); 