
// IMPORTANT: Replace this with the store owner's WhatsApp number.
// Include country code 91. Do not include + or spaces.

const whatsappNumber = "919629932055"; // Replace with actual number

// Sample products
// Replace these with the actual store products later.

const sampleProducts = [
    {
        id: 1,
        name: "Elegant Silk Saree",
        category: "Sarees",
        price: 1299,
        image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=700",
        is_new: true
    },
    {
        id: 2,
        name: "Traditional Designer Saree",
        category: "Sarees",
        price: 1599,
        image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=700",
        is_new: true
    },
    {
        id: 3,
        name: "Classic Cotton Kurti",
        category: "Kurtis",
        price: 699,
        image: "https://images.unsplash.com/photo-1759840278381-bf7d5e332050?w=700"
    },
    {
        id: 4,
        name: "Designer Kurti",
        category: "Kurtis",
        price: 899,
        image: "https://images.unsplash.com/photo-1708534246051-7f47b279e94b?w=700"
    },
    {
        id: 5,
        name: "Festive Collection Saree",
        category: "Sarees",
        price: 1899,
        image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=700",
        is_new: true
    },
    {
        id: 6,
        name: "Everyday Wear Kurti",
        category: "Kurtis",
        price: 599,
        image: "https://images.unsplash.com/photo-1708534419572-6e6614a53ca1?w=700"
    },
    {
        id: 7,
        name: "Midnight Bloom Saree",
        category: "Sarees",
        price: 2199,
        image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=700",
        is_new: true
    },
    {
        id: 8,
        name: "Indigo Floral Saree",
        category: "Sarees",
        price: 1799,
        image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=700",
        is_new: true
    },
    {
        id: 10,
        name: "Lavender Dream Saree",
        category: "Sarees",
        price: 2099,
        image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=700",
        is_new: true
    },
    {
        id: 19,
        name: "Demo Saree 7",
        category: "Sarees",
        price: 1499,
        image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=700",
        is_new: true
    },
    {
        id: 20,
        name: "Demo Saree 8",
        category: "Sarees",
        price: 1599,
        image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=700",
        is_new: true
    },
    {
        id: 21,
        name: "Demo Saree 9",
        category: "Sarees",
        price: 1699,
        image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=700",
        is_new: true
    },
    {
        id: 22,
        name: "Demo Saree 10",
        category: "Sarees",
        price: 1799,
        image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=700",
        is_new: true
    },
    {
        id: 23,
        name: "Demo Saree 11",
        category: "Sarees",
        price: 1899,
        image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=700",
        is_new: true
    },
    {
        id: 11,
        name: "Soft Cotton Kurti",
        category: "Kurtis",
        price: 749,
        image: "https://images.unsplash.com/photo-1759840278381-bf7d5e332050?w=700"
    },
    {
        id: 12,
        name: "Printed Anarkali Kurti",
        category: "Kurtis",
        price: 999,
        image: "https://images.unsplash.com/photo-1708534246051-7f47b279e94b?w=700"
    },
    {
        id: 13,
        name: "Everyday Blue Kurti",
        category: "Kurtis",
        price: 649,
        image: "https://images.unsplash.com/photo-1708534419572-6e6614a53ca1?w=700"
    },
    {
        id: 14,
        name: "Floral Festive Kurti",
        category: "Kurtis",
        price: 1099,
        image: "https://images.unsplash.com/photo-1708534246051-7f47b279e94b?w=700"
    },
    {
        id: 15,
        name: "Classic Straight Kurti",
        category: "Kurtis",
        price: 799,
        image: "https://images.unsplash.com/photo-1708534419572-6e6614a53ca1?w=700"
    },
    {
        id: 16,
        name: "Indigo Print Kurti",
        category: "Kurtis",
        price: 899,
        image: "https://images.unsplash.com/photo-1759840278381-bf7d5e332050?w=700"
    },
    {
        id: 17,
        name: "Rose Pattern Kurti",
        category: "Kurtis",
        price: 849,
        image: "https://images.unsplash.com/photo-1708534246051-7f47b279e94b?w=700"
    },
    {
        id: 18,
        name: "Festive Flair Kurti",
        category: "Kurtis",
        price: 1199,
        image: "https://images.unsplash.com/photo-1708534419572-6e6614a53ca1?w=700"
    }
];

sampleProducts.forEach(product => {
    product.image_urls = Array(4).fill(product.image);
});

const productGrid = document.getElementById("productGrid");
const launchesTrack = document.getElementById("launchesTrack");
const productStatus = document.getElementById("productStatus");
const productDetailsDialog = document.getElementById("productDetailsDialog");
const productDetailsGallery = document.getElementById("productDetailsGallery");
const productDetailsImage = document.getElementById("productDetailsImage");
const productImageDots = document.getElementById("productImageDots");
const productImagePrevious = document.getElementById("productImagePrevious");
const productImageNext = document.getElementById("productImageNext");
let activeProduct;
let activeProductImages = [];
let activeProductImageIndex = 0;
const isDemoMode = new URLSearchParams(window.location.search).get("demo") === "1";
let products = isDemoMode ? sampleProducts : [];
let favorites = loadStoredArray("she-store-favorites");
let cart = loadStoredArray("she-store-cart");

function loadStoredArray(key) {
    try {
        const storedValue = JSON.parse(localStorage.getItem(key));
        return Array.isArray(storedValue) ? storedValue : [];
    } catch (error) {
        return [];
    }
}

function saveFavorites() {
    localStorage.setItem("she-store-favorites", JSON.stringify(favorites));
}

function saveCart() {
    localStorage.setItem("she-store-cart", JSON.stringify(cart));
}

function getProductById(productId) {
    return products.find(product => String(product.id) === String(productId));
}

function getProductImageUrls(product) {
    const imageUrls = Array.isArray(product.image_urls)
        ? product.image_urls.filter(imageUrl => typeof imageUrl === "string" && imageUrl)
        : [];
    if (imageUrls.length > 0) {
        return imageUrls;
    }

    const fallbackImage = product.image || product.image_url;
    return fallbackImage ? [fallbackImage] : [];
}

function updateActionCounts() {
    const favoritesCount = document.getElementById("favoritesCount");
    const cartCount = document.getElementById("cartCount");
    favoritesCount.textContent = String(favorites.length);
    cartCount.textContent = String(cart.reduce((total, item) => total + item.quantity, 0));
}

function toggleFavorite(productId) {
    const normalizedId = String(productId);
    if (favorites.includes(normalizedId)) {
        favorites = favorites.filter(id => id !== normalizedId);
    } else {
        favorites.push(normalizedId);
    }
    saveFavorites();
    updateActionCounts();

    const activeFilter = document.querySelector(".filter-btn.active");
    if (activeFilter && activeFilter.dataset.filter === "Favorites") {
        displayProducts("Favorites");
    } else {
        document.querySelectorAll(".favorite-button").forEach(button => {
            if (String(button.dataset.productId) === normalizedId) {
                button.classList.toggle("active", favorites.includes(normalizedId));
                button.innerHTML = favorites.includes(normalizedId) ? "&#9829;" : "&#9825;";
                button.setAttribute(
                    "aria-label",
                    favorites.includes(normalizedId) ? "Remove from favorites" : "Add to favorites"
                );
            }
        });
    }
}

function addToCart(productId) {
    const normalizedId = String(productId);
    const existingItem = cart.find(item => item.id === normalizedId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ id: normalizedId, quantity: 1 });
    }
    saveCart();
    renderCart();
    updateActionCounts();
}

function changeCartQuantity(productId, change) {
    const item = cart.find(cartItem => cartItem.id === String(productId));
    if (!item) {
        return;
    }
    item.quantity += change;
    if (item.quantity <= 0) {
        cart = cart.filter(cartItem => cartItem.id !== String(productId));
    }
    saveCart();
    renderCart();
    updateActionCounts();
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== String(productId));
    saveCart();
    renderCart();
    updateActionCounts();
}

function renderCart() {
    const cartItems = document.getElementById("cartItems");
    const cartSubtotal = document.getElementById("cartSubtotal");
    const cartWhatsapp = document.getElementById("cartWhatsapp");
    cartItems.replaceChildren();

    let subtotal = 0;
    cart.forEach(item => {
        const product = getProductById(item.id);
        if (!product) {
            return;
        }
        subtotal += Number(product.price) * item.quantity;

        const row = document.createElement("article");
        row.className = "cart-item";
        const image = document.createElement("img");
        image.src = product.image;
        image.alt = product.name;

        const details = document.createElement("div");
        details.className = "cart-item-info";
        const name = document.createElement("h3");
        name.textContent = product.name;
        const price = document.createElement("p");
        price.className = "cart-item-price";
        price.textContent = `₹${Number(product.price).toLocaleString("en-IN")} each`;
        const quantity = document.createElement("div");
        quantity.className = "quantity-controls";
        const decrease = document.createElement("button");
        decrease.type = "button";
        decrease.textContent = "-";
        decrease.setAttribute("aria-label", `Decrease ${product.name} quantity`);
        decrease.addEventListener("click", () => changeCartQuantity(product.id, -1));
        const quantityText = document.createElement("span");
        quantityText.textContent = String(item.quantity);
        const increase = document.createElement("button");
        increase.type = "button";
        increase.textContent = "+";
        increase.setAttribute("aria-label", `Increase ${product.name} quantity`);
        increase.addEventListener("click", () => changeCartQuantity(product.id, 1));
        quantity.append(decrease, quantityText, increase);
        details.append(name, price, quantity);

        const remove = document.createElement("button");
        remove.type = "button";
        remove.className = "remove-cart-item";
        remove.innerHTML = "&times;";
        remove.setAttribute("aria-label", `Remove ${product.name} from cart`);
        remove.addEventListener("click", () => removeFromCart(product.id));
        row.append(image, details, remove);
        cartItems.appendChild(row);
    });

    if (cartItems.childElementCount === 0) {
        const empty = document.createElement("p");
        empty.className = "cart-empty";
        empty.textContent = "Your cart is empty.";
        cartItems.appendChild(empty);
    }

    cartSubtotal.textContent = `₹${subtotal.toLocaleString("en-IN")}`;
    const orderLines = cart.map(item => {
        const product = getProductById(item.id);
        return product
            ? `${item.quantity} x ${product.name} - ₹${(Number(product.price) * item.quantity).toLocaleString("en-IN")}`
            : null;
    }).filter(Boolean);
    const message = orderLines.length
        ? `Hi! I'd like to place this order:\n\n${orderLines.join("\n")}\n\nSubtotal: ₹${subtotal.toLocaleString("en-IN")}`
        : "Hi! I'd like to see the collection.";
    cartWhatsapp.href = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

function getProductOrderUrl(product) {
    const message = `Hi! I'm interested in ${product.name} (₹${product.price}). Please share more details.`;
    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

function renderProductDetailsGallery() {
    const imageUrl = activeProductImages[activeProductImageIndex];
    productDetailsImage.src = imageUrl;
    productDetailsImage.alt = `${activeProduct.name} - photo ${activeProductImageIndex + 1} of ${activeProductImages.length}`;
    productImageDots.replaceChildren();

    activeProductImages.forEach((_, index) => {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.className = "product-image-dot";
        dot.setAttribute("aria-label", `Show photo ${index + 1}`);
        dot.setAttribute("aria-pressed", String(index === activeProductImageIndex));
        dot.classList.toggle("active", index === activeProductImageIndex);
        dot.addEventListener("click", () => {
            activeProductImageIndex = index;
            renderProductDetailsGallery();
        });
        productImageDots.appendChild(dot);
    });

    const hasMultipleImages = activeProductImages.length > 1;
    productImagePrevious.hidden = !hasMultipleImages;
    productImageNext.hidden = !hasMultipleImages;
    productImageDots.hidden = !hasMultipleImages;
}

function showProductDetails(product) {
    activeProduct = product;
    activeProductImages = getProductImageUrls(product);
    activeProductImageIndex = 0;
    if (activeProductImages.length === 0) {
        productStatus.textContent = `Photos are not available for ${product.name}.`;
        productStatus.hidden = false;
        return;
    }

    document.getElementById("productDetailsCategory").textContent = product.category;
    document.getElementById("productDetailsName").textContent = product.name;
    document.getElementById("productDetailsPrice").textContent = `₹${Number(product.price).toLocaleString("en-IN")}`;
    document.getElementById("productDetailsOrder").href = getProductOrderUrl(product);
    renderProductDetailsGallery();
    if (!productDetailsDialog.open) {
        productDetailsDialog.showModal();
    }
}

function moveProductGallery(direction) {
    if (activeProductImages.length < 2) {
        return;
    }

    activeProductImageIndex = (
        activeProductImageIndex + direction + activeProductImages.length
    ) % activeProductImages.length;
    renderProductDetailsGallery();
}

function createProductCard(product, className = "product-card") {
    const productCard = document.createElement("article");
    productCard.className = className;

    const imageWrap = document.createElement("div");
    imageWrap.className = "product-image-wrap";
    const imageButton = document.createElement("button");
    imageButton.type = "button";
    imageButton.className = "product-image-trigger";
    imageButton.setAttribute("aria-label", `View photos of ${product.name}`);
    imageButton.addEventListener("click", () => showProductDetails(product));
    const image = document.createElement("img");
    image.src = product.image;
    image.alt = product.name;
    image.className = "product-image";
    image.loading = "lazy";
    imageButton.appendChild(image);
    imageWrap.appendChild(imageButton);

    const favoriteButton = document.createElement("button");
    favoriteButton.type = "button";
    favoriteButton.className = "favorite-button";
    favoriteButton.dataset.productId = String(product.id);
    const isFavorite = favorites.includes(String(product.id));
    favoriteButton.classList.toggle("active", isFavorite);
    favoriteButton.innerHTML = isFavorite ? "&#9829;" : "&#9825;";
    favoriteButton.setAttribute(
        "aria-label",
        isFavorite ? `Remove ${product.name} from favorites` : `Add ${product.name} to favorites`
    );
    favoriteButton.addEventListener("click", () => toggleFavorite(product.id));
    imageWrap.appendChild(favoriteButton);

    if (product.is_new) {
        const badge = document.createElement("span");
        badge.className = "product-badge";
        badge.textContent = "New arrival";
        imageWrap.appendChild(badge);
    }

    const info = document.createElement("div");
    info.className = "product-info";
    const category = document.createElement("p");
    category.className = "product-category";
    category.textContent = product.category;
    const name = document.createElement("h3");
    name.textContent = product.name;
    const price = document.createElement("p");
    price.className = "product-price";
    price.textContent = `₹${Number(product.price).toLocaleString("en-IN")}`;
    const orderLink = document.createElement("a");
    orderLink.href = getProductOrderUrl(product);
    orderLink.className = "order-btn";
    orderLink.textContent = "Order on WhatsApp";
    const addCartButton = document.createElement("button");
    addCartButton.type = "button";
    addCartButton.className = "add-cart-btn";
    addCartButton.textContent = "Add to cart";
    addCartButton.addEventListener("click", () => addToCart(product.id));
    const actions = document.createElement("div");
    actions.className = "product-actions";
    actions.append(addCartButton, orderLink);
    info.append(category, name, price, actions);
    productCard.append(imageWrap, info);

    return productCard;
}

// Display products
function displayProducts(category = "All") {

    const filteredProducts = category === "All"
        ? products
        : category === "Favorites"
            ? products.filter(product => favorites.includes(String(product.id)))
            : products.filter(product => product.category === category);

    productGrid.replaceChildren();

    filteredProducts.forEach(product => {
        productGrid.appendChild(createProductCard(product));
    });

    productStatus.hidden = filteredProducts.length > 0;
    if (filteredProducts.length === 0) {
        productStatus.textContent = category === "Favorites"
            ? "You have no saved favorites yet."
            : "No products are available right now.";
    } else {
        productStatus.textContent = "";
    }
}

function displayLaunches() {
    launchesTrack.replaceChildren();
    products
        .filter(product => product.category === "Sarees" && product.is_new)
        .forEach(product => launchesTrack.appendChild(createProductCard(product, "product-card launch-card")));
}

async function loadStoreProducts() {
    if (isDemoMode) {
        return;
    }

    const config = window.STORE_CONFIG;
    if (!config || !config.url || !config.anonKey ||
        config.url.includes("YOUR_") || config.anonKey.includes("YOUR_")) {
        productStatus.textContent = "Our collection is being prepared. Please check back soon.";
        productStatus.hidden = false;
        return;
    }

    try {
        if (!window.supabase) {
            throw new Error("The Supabase client could not be loaded. Check your internet connection.");
        }

        const client = window.supabase.createClient(config.url, config.anonKey);
        const { data, error } = await client
            .from("products")
            .select("id, name, category, price, image_url, image_urls, is_new")
            .order("created_at", { ascending: false });

        if (error) {
            throw error;
        }

        products = data.map(product => {
            const imageUrls = Array.isArray(product.image_urls) && product.image_urls.length > 0
                ? product.image_urls
                : [product.image_url];
            return {
                ...product,
                image_urls: imageUrls,
                image: imageUrls[0] || product.image_url
            };
        });
        productStatus.textContent = products.length === 0
            ? "Our collection is being updated. Please check back soon."
            : "";
        displayProducts(document.querySelector(".filter-btn.active").dataset.filter);
        displayLaunches();
        cart = cart.filter(item => getProductById(item.id));
        saveCart();
        renderCart();
        updateActionCounts();
    } catch (error) {
        products = [];
        productStatus.textContent = `Products could not be loaded: ${error.message}`;
        displayProducts();
        displayLaunches();
    }
}

async function loadStoreCategoryImages() {
    if (isDemoMode) {
        document.body.classList.remove("category-images-pending");
        return;
    }

    const config = window.STORE_CONFIG;
    if (!config || !config.url || !config.anonKey ||
        config.url.includes("YOUR_") || config.anonKey.includes("YOUR_")) {
        document.body.classList.remove("category-images-pending");
        return;
    }

    try {
        if (!window.supabase) {
            throw new Error("The Supabase client could not be loaded.");
        }

        const client = window.supabase.createClient(config.url, config.anonKey);
        const { data, error } = await client
            .from("category_images")
            .select("category, image_url");

        if (error) {
            throw error;
        }

        const imageUrls = { ...(window.STORE_CATEGORY_IMAGE_DEFAULTS || {}) };
        data.forEach(image => {
            imageUrls[image.category] = image.image_url;
        });
        document.querySelectorAll(".category-card").forEach(card => {
            const imageUrl = imageUrls[card.dataset.category];
            if (imageUrl) {
                card.querySelector("img").src = imageUrl;
            }
        });
        if (imageUrls.Hero) {
            document.querySelector(".hero").style.setProperty(
                "--hero-background-image",
                `url("${imageUrls.Hero}")`
            );
        }
    } catch (error) {
        console.error(`Category poster images could not be loaded: ${error.message}`);
    } finally {
        document.body.classList.remove("category-images-pending");
    }
}

// Show sarees marked as new in the horizontal launches carousel.
displayLaunches();

document.getElementById("launchesPrev").addEventListener("click", () => {
    launchesTrack.scrollBy({ left: -launchesTrack.clientWidth * 0.8, behavior: "smooth" });
});

document.getElementById("launchesNext").addEventListener("click", () => {
    launchesTrack.scrollBy({ left: launchesTrack.clientWidth * 0.8, behavior: "smooth" });
});

productImagePrevious.addEventListener("click", () => moveProductGallery(-1));
productImageNext.addEventListener("click", () => moveProductGallery(1));
document.getElementById("productDetailsAddToCart").addEventListener("click", () => {
    if (activeProduct) {
        addToCart(activeProduct.id);
    }
});
document.getElementById("closeProductDetails").addEventListener("click", () => {
    productDetailsDialog.close();
});
productDetailsDialog.addEventListener("click", event => {
    if (event.target === productDetailsDialog) {
        productDetailsDialog.close();
    }
});

let galleryTouchStartX = null;
productDetailsGallery.addEventListener("touchstart", event => {
    galleryTouchStartX = event.changedTouches.length > 0
        ? event.changedTouches[0].clientX
        : null;
}, { passive: true });
productDetailsGallery.addEventListener("touchend", event => {
    if (galleryTouchStartX === null || event.changedTouches.length === 0) {
        galleryTouchStartX = null;
        return;
    }

    const touchDistance = event.changedTouches[0].clientX - galleryTouchStartX;
    galleryTouchStartX = null;
    if (Math.abs(touchDistance) > 40) {
        moveProductGallery(touchDistance < 0 ? 1 : -1);
    }
}, { passive: true });
productDetailsGallery.addEventListener("touchcancel", () => {
    galleryTouchStartX = null;
}, { passive: true });

// Filter buttons
const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn => btn.classList.remove("active"));

        button.classList.add("active");

        displayProducts(button.dataset.filter);

    });

});

// Category cards
document.querySelectorAll(".category-card").forEach(card => {

    card.addEventListener("click", () => {

        const category = card.dataset.category;

        if (category === "New Arrivals") {
            displayProducts("All");
        } else {
            displayProducts(category);
        }

        filterButtons.forEach(btn => {
            btn.classList.toggle(
                "active",
                btn.dataset.filter === category ||
                (category === "New Arrivals" && btn.dataset.filter === "All")
            );
        });

    });

});

// Mobile menu
const menuToggle = document.getElementById("menuToggle");
const navbar = document.getElementById("navbar");

menuToggle.addEventListener("click", () => {
    navbar.classList.toggle("show");
});

// Close mobile menu after clicking a link
document.querySelectorAll("#navbar a").forEach(link => {

    link.addEventListener("click", () => {
        navbar.classList.remove("show");
    });

});

// Footer WhatsApp link
document.getElementById("contactWhatsapp").href =
    `https://wa.me/${whatsappNumber}`;

// Initial product display
document.getElementById("currentYear").textContent = new Date().getFullYear();
displayProducts();
loadStoreProducts();
loadStoreCategoryImages();
renderCart();
updateActionCounts();

const cartDrawer = document.getElementById("cartDrawer");
const drawerBackdrop = document.getElementById("drawerBackdrop");

function openCart() {
    cartDrawer.classList.add("open");
    cartDrawer.setAttribute("aria-hidden", "false");
    drawerBackdrop.hidden = false;
    document.body.classList.add("cart-open");
    document.getElementById("cartClose").focus();
}

function closeCart() {
    cartDrawer.classList.remove("open");
    cartDrawer.setAttribute("aria-hidden", "true");
    drawerBackdrop.hidden = true;
    document.body.classList.remove("cart-open");
}

document.getElementById("cartButton").addEventListener("click", openCart);
document.getElementById("cartClose").addEventListener("click", closeCart);
drawerBackdrop.addEventListener("click", closeCart);
document.getElementById("favoritesButton").addEventListener("click", () => {
    filterButtons.forEach(button => {
        button.classList.toggle("active", button.dataset.filter === "Favorites");
    });
    displayProducts("Favorites");
    document.getElementById("products").scrollIntoView({ behavior: "smooth" });
});
document.addEventListener("keydown", event => {
    if (event.key === "Escape" && cartDrawer.classList.contains("open")) {
        closeCart();
    }
});
