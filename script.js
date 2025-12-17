// ========== CARROUSEL DEALS ==========
const dealsTrack = document.getElementById('deals-track');
const dealsPrev = document.getElementById('deals-prev');
const dealsNext = document.getElementById('deals-next');

if (dealsTrack && dealsPrev && dealsNext) {
    // Récupérer tous les produits
    const dealsItems = Array.from(dealsTrack.children);
    const dealsCount = dealsItems.length;
    
    // Dupliquer les produits pour la boucle infinie
    dealsItems.forEach(item => {
        const clone = item.cloneNode(true);
        dealsTrack.appendChild(clone);
    });
    
    let dealsIndex = 0;
    
    // Calculer la largeur d'une carte (ajustez si nécessaire)
    function getDealsWidth() {
        return dealsItems[0].offsetWidth + 20; // 20 = gap
    }
    
    // Afficher le produit à l'index donné
    function showDealsImage(index) {
        dealsIndex = index;
        const width = getDealsWidth();
        dealsTrack.style.transition = 'transform 0.4s ease';
        dealsTrack.style.transform = `translateX(-${dealsIndex * width}px)`;
        
        // Si on dépasse le dernier original, revenir au début
        if (dealsIndex >= dealsCount) {
            setTimeout(() => {
                dealsTrack.style.transition = 'none';
                dealsIndex = 0;
                dealsTrack.style.transform = 'translateX(0)';
            }, 400);
        }
    }
    
    // Aller au suivant
    function nextDeals() {
        showDealsImage(dealsIndex + 1);
    }
    
    // Aller au précédent
    function prevDeals() {
        if (dealsIndex === 0) {
            // Sauter à la fin sans animation
            dealsTrack.style.transition = 'none';
            dealsIndex = dealsCount;
            dealsTrack.style.transform = `translateX(-${dealsIndex * getDealsWidth()}px)`;
            
            setTimeout(() => {
                dealsIndex--;
                dealsTrack.style.transition = 'transform 0.4s ease';
                dealsTrack.style.transform = `translateX(-${dealsIndex * getDealsWidth()}px)`;
            }, 20);
        } else {
            showDealsImage(dealsIndex - 1);
        }
    }
    
    // Events
    dealsNext.addEventListener('click', nextDeals);
    dealsPrev.addEventListener('click', prevDeals);
}

// ========== CARROUSEL CATEGORIES ==========
const categoriesTrack = document.getElementById('categories-track');
const categoriesPrev = document.getElementById('categories-prev');
const categoriesNext = document.getElementById('categories-next');

if (categoriesTrack && categoriesPrev && categoriesNext) {
    // Récupérer toutes les catégories
    const categoriesItems = Array.from(categoriesTrack.children);
    const categoriesCount = categoriesItems.length;
    
    // Dupliquer les catégories pour la boucle infinie
    categoriesItems.forEach(item => {
        const clone = item.cloneNode(true);
        categoriesTrack.appendChild(clone);
    });
    
    let categoriesIndex = 0;
    
    // Calculer la largeur d'une carte
    function getCategoriesWidth() {
        return categoriesItems[0].offsetWidth + 20; // 20 = gap
    }
    
    // Afficher la catégorie à l'index donné
    function showCategoriesImage(index) {
        categoriesIndex = index;
        const width = getCategoriesWidth();
        categoriesTrack.style.transition = 'transform 0.4s ease';
        categoriesTrack.style.transform = `translateX(-${categoriesIndex * width}px)`;
        
        // Si on dépasse le dernier original, revenir au début
        if (categoriesIndex >= categoriesCount) {
            setTimeout(() => {
                categoriesTrack.style.transition = 'none';
                categoriesIndex = 0;
                categoriesTrack.style.transform = 'translateX(0)';
            }, 400);
        }
    }
    
    // Aller au suivant
    function nextCategories() {
        showCategoriesImage(categoriesIndex + 1);
    }
    
    // Aller au précédent
    function prevCategories() {
        if (categoriesIndex === 0) {
            // Sauter à la fin sans animation
            categoriesTrack.style.transition = 'none';
            categoriesIndex = categoriesCount;
            categoriesTrack.style.transform = `translateX(-${categoriesIndex * getCategoriesWidth()}px)`;
            
            setTimeout(() => {
                categoriesIndex--;
                categoriesTrack.style.transition = 'transform 0.4s ease';
                categoriesTrack.style.transform = `translateX(-${categoriesIndex * getCategoriesWidth()}px)`;
            }, 20);
        } else {
            showCategoriesImage(categoriesIndex - 1);
        }
    }
    
    // Events
    categoriesNext.addEventListener('click', nextCategories);
    categoriesPrev.addEventListener('click', prevCategories);
}

// ========== MENU MOBILE (BONUS) ==========
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
}