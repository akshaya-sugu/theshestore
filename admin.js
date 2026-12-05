const config = window.STORE_CONFIG;
const bucketName = "product-images";
const statusMessage = document.getElementById("adminStatus");
const loginPanel = document.getElementById("loginPanel");
const loginForm = document.getElementById("loginForm");
const dashboard = document.getElementById("dashboard");
const productForm = document.getElementById("productForm");
const productList = document.getElementById("productList");
const imageInput = document.getElementById("image");
const imageHelp = document.getElementById("imageHelp");
const newLaunchInput = document.getElementById("isNew");
const saveButton = document.getElementById("saveProduct");
const cancelEditButton = document.getElementById("cancelEdit");
let client;
let currentUser;
let editingProduct;

function showStatus(message, type = "info") {
    statusMessage.textContent = message;
    statusMessage.dataset.type = type;
    statusMessage.hidden = !message;
}

function isConfigured() {
    return config &&
        config.url &&
        config.anonKey &&
        !config.url.includes("YOUR_") &&
        !config.anonKey.includes("YOUR_");
}

function bucketPathFromUrl(imageUrl) {
    const marker = `/storage/v1/object/public/${bucketName}/`;
    const markerIndex = imageUrl.indexOf(marker);
    return markerIndex === -1
        ? null
        : decodeURIComponent(imageUrl.slice(markerIndex + marker.length));
}

function getProductImageUrls(product) {
    const imageUrls = Array.isArray(product.image_urls)
        ? product.image_urls.filter(imageUrl => typeof imageUrl === "string" && imageUrl)
        : [];
    return imageUrls.length ? imageUrls : product.image_url ? [product.image_url] : [];
}

async function removeStoredImages(imageUrls) {
    const paths = [...new Set(imageUrls.map(bucketPathFromUrl).filter(Boolean))];
    if (paths.length === 0) {
        return;
    }

    const { error } = await client.storage.from(bucketName).remove(paths);
    if (error) {
        throw error;
    }
}

function resetForm() {
    editingProduct = null;
    productForm.reset();
    syncNewLaunchOption();
    document.getElementById("formTitle").textContent = "Add a product";
    saveButton.textContent = "Add product";
    imageInput.required = true;
    imageHelp.textContent = "Choose 3 or 4 JPG, PNG, WebP, or AVIF photos. Maximum 10 MB each. On edit, leave empty to keep the current gallery.";
    cancelEditButton.hidden = true;
}

function beginEdit(product) {
    editingProduct = product;
    document.getElementById("productName").value = product.name;
    document.getElementById("category").value = product.category;
    document.getElementById("price").value = product.price;
    newLaunchInput.checked = product.is_new;
    syncNewLaunchOption();
    imageInput.value = "";
    imageInput.required = false;
    imageHelp.textContent = `Current gallery: ${getProductImageUrls(product).length} photo(s). Choose 3 or 4 new photos to replace it, or leave empty to keep it.`;
    document.getElementById("formTitle").textContent = "Edit product";
    saveButton.textContent = "Save changes";
    cancelEditButton.hidden = false;
    document.getElementById("productName").focus();
}

function syncNewLaunchOption() {
    const isSaree = document.getElementById("category").value === "Sarees";
    newLaunchInput.disabled = !isSaree;
    if (!isSaree) {
        newLaunchInput.checked = false;
    }
}

function renderProducts(products) {
    productList.replaceChildren();

    if (products.length === 0) {
        const emptyMessage = document.createElement("p");
        emptyMessage.className = "empty-list";
        emptyMessage.textContent = "No products yet. Add your first product using the form.";
        productList.appendChild(emptyMessage);
        return;
    }

    products.forEach(product => {
        const row = document.createElement("article");
        row.className = "product-row";
        const image = document.createElement("img");
        image.src = product.image_url;
        image.alt = product.name;
        image.loading = "lazy";

        const details = document.createElement("div");
        const name = document.createElement("h4");
        name.textContent = product.name;
        const description = document.createElement("p");
        description.textContent = `${product.category} · ₹${Number(product.price).toLocaleString("en-IN")} · ${getProductImageUrls(product).length} photos${product.is_new ? " · New launch" : ""}`;
        details.append(name, description);

        const actions = document.createElement("div");
        actions.className = "row-actions";
        const editButton = document.createElement("button");
        editButton.type = "button";
        editButton.textContent = "Edit";
        editButton.addEventListener("click", () => beginEdit(product));
        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.className = "delete-button";
        deleteButton.textContent = "Delete";
        deleteButton.addEventListener("click", () => deleteProduct(product));
        actions.append(editButton, deleteButton);
        row.append(image, details, actions);
        productList.appendChild(row);
    });
}

async function loadProducts() {
    const { data, error } = await client
        .from("products")
        .select("id, name, category, price, image_url, image_urls, is_new, created_at")
        .order("created_at", { ascending: false });

    if (error) {
        throw error;
    }

    renderProducts(data);
}

async function loadCategoryImages() {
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

    document.querySelectorAll(".poster-editor").forEach(editor => {
        const category = editor.dataset.posterCategory;
        const imageUrl = imageUrls[category];
        const preview = editor.querySelector(".poster-preview");
        preview.src = imageUrl || "";
        editor.dataset.currentImage = imageUrl || "";
    });
}

async function openDashboard(session) {
    const { data, error } = await client
        .from("store_admins")
        .select("user_id")
        .eq("user_id", session.user.id)
        .maybeSingle();

    if (error) {
        throw error;
    }

    if (!data) {
        await client.auth.signOut();
        throw new Error("This account is not an approved store admin. Ask the project owner to grant access.");
    }

    currentUser = session.user;
    loginPanel.hidden = true;
    dashboard.hidden = false;
    showStatus("");
    await loadProducts();
    try {
        await loadCategoryImages();
    } catch (error) {
        showStatus(`Could not load category poster images: ${error.message}`, "error");
    }
}

async function uploadImage(file) {
    const allowedTypes = {
        "image/jpeg": "jpg",
        "image/png": "png",
        "image/webp": "webp",
        "image/avif": "avif"
    };

    if (!allowedTypes[file.type]) {
        throw new Error("Choose a JPG, PNG, WebP, or AVIF image.");
    }

    if (file.size > 10 * 1024 * 1024) {
        throw new Error("Images must be 10 MB or smaller.");
    }

    const path = `${currentUser.id}/${crypto.randomUUID()}.${allowedTypes[file.type]}`;
    const { error } = await client.storage
        .from(bucketName)
        .upload(path, file, { contentType: file.type, upsert: false });

    if (error) {
        throw error;
    }

    const { data } = client.storage.from(bucketName).getPublicUrl(path);
    return { path, url: data.publicUrl };
}

async function saveCategoryImage(editor) {
    const category = editor.dataset.posterCategory;
    const input = editor.querySelector(".poster-input");
    const button = editor.querySelector(".poster-save");
    const file = input.files[0];
    if (!file) {
        showStatus(`Choose a new ${category} poster image first.`, "error");
        return;
    }

    button.disabled = true;
    showStatus("");
    let uploadedImage;
    let imageSaved = false;
    const previousImageUrl = editor.dataset.currentImage;
    try {
        uploadedImage = await uploadImage(file);
        const { error } = await client
            .from("category_images")
            .upsert({ category, image_url: uploadedImage.url });

        if (error) {
            throw error;
        }

        imageSaved = true;
        editor.dataset.currentImage = uploadedImage.url;
        editor.querySelector(".poster-preview").src = uploadedImage.url;
        input.value = "";

        if (previousImageUrl && previousImageUrl !== uploadedImage.url) {
            try {
                await removeStoredImages([previousImageUrl]);
            } catch (error) {
                showStatus(`${category} poster updated, but its previous image could not be removed: ${error.message}`, "error");
                return;
            }
        }
        showStatus(`${category} poster image updated.`, "success");
    } catch (error) {
        let message = error.message;
        if (!imageSaved && uploadedImage) {
            try {
                await removeStoredImages([uploadedImage.url]);
            } catch (cleanupError) {
                message += ` The new image could not be removed: ${cleanupError.message}`;
            }
        }
        showStatus(`Could not update ${category} poster image: ${message}`, "error");
    } finally {
        button.disabled = false;
    }
}

async function saveProduct(event) {
    event.preventDefault();
    showStatus("");
    saveButton.disabled = true;

    const uploadedImages = [];
    let previousImageUrls = [];
    let productSaved = false;
    try {
        const name = document.getElementById("productName").value.trim();
        const price = Number(document.getElementById("price").value);
        if (!name || !Number.isSafeInteger(price) || price <= 0) {
            throw new Error("Enter a product name and a whole-number price greater than zero.");
        }

        const files = Array.from(imageInput.files);
        if (files.length > 0 && (files.length < 3 || files.length > 4)) {
            throw new Error("Choose 3 or 4 photos for a product.");
        }
        if (!editingProduct && files.length === 0) {
            throw new Error("Choose 3 or 4 photos before adding the product.");
        }

        let imageUrls = editingProduct ? getProductImageUrls(editingProduct) : [];
        if (files.length > 0) {
            previousImageUrls = editingProduct ? getProductImageUrls(editingProduct) : [];
            for (const file of files) {
                uploadedImages.push(await uploadImage(file));
            }
            imageUrls = uploadedImages.map(image => image.url);
        }
        if (imageUrls.length === 0) {
            throw new Error("This product needs at least one photo.");
        }

        const product = {
            name,
            category: document.getElementById("category").value,
            price,
            image_url: imageUrls[0],
            image_urls: imageUrls,
            is_new: newLaunchInput.checked
        };
        const wasEditing = Boolean(editingProduct);
        const query = wasEditing
            ? client.from("products").update(product).eq("id", editingProduct.id)
            : client.from("products").insert(product);
        const { error } = await query;
        if (error) {
            throw error;
        }

        productSaved = true;
        resetForm();
        try {
            await loadProducts();
        } catch (error) {
            showStatus(`Product saved, but the list could not be refreshed: ${error.message}`, "error");
            return;
        }

        if (previousImageUrls.length > 0) {
            try {
                await removeStoredImages(previousImageUrls);
            } catch (error) {
                showStatus(`Product saved, but its previous photos could not be removed: ${error.message}`, "error");
                return;
            }
        }
        showStatus(wasEditing ? "Product updated." : "Product added.", "success");
    } catch (error) {
        let message = error.message;
        if (!productSaved && uploadedImages.length > 0) {
            try {
                await removeStoredImages(uploadedImages.map(image => image.url));
            } catch (cleanupError) {
                message += ` Uploaded photos could not be removed: ${cleanupError.message}`;
            }
        }
        showStatus(`Could not save product: ${message}`, "error");
    } finally {
        saveButton.disabled = false;
    }
}

async function deleteProduct(product) {
    if (!window.confirm(`Delete "${product.name}" from the storefront?`)) {
        return;
    }

    showStatus("");
    try {
        const { error } = await client.from("products").delete().eq("id", product.id);
        if (error) {
            throw error;
        }
        await loadProducts();

        try {
            await removeStoredImages(getProductImageUrls(product));
        } catch (error) {
            showStatus(`Product deleted, but its photos could not be removed: ${error.message}`, "error");
            return;
        }
        showStatus("Product deleted.", "success");
    } catch (error) {
        showStatus(`Could not delete product: ${error.message}`, "error");
    }
}

if (!isConfigured()) {
    showStatus("Setup required: add your Supabase project URL and publishable anon key to supabase-config.js.", "error");
    loginForm.querySelector("button").disabled = true;
} else if (!window.supabase) {
    showStatus("The Supabase client could not be loaded. Check your internet connection and reload.", "error");
    loginForm.querySelector("button").disabled = true;
} else {
    client = window.supabase.createClient(config.url, config.anonKey);
    document.getElementById("category").addEventListener("change", syncNewLaunchOption);
    syncNewLaunchOption();

    loginForm.addEventListener("submit", async event => {
        event.preventDefault();
        const button = loginForm.querySelector("button");
        button.disabled = true;
        showStatus("");
        try {
            const { data, error } = await client.auth.signInWithPassword({
                email: document.getElementById("email").value.trim(),
                password: document.getElementById("password").value
            });
            if (error) {
                throw error;
            }
            await openDashboard(data.session);
        } catch (error) {
            showStatus(`Sign-in failed: ${error.message}`, "error");
        } finally {
            button.disabled = false;
        }
    });

    productForm.addEventListener("submit", saveProduct);
    document.querySelectorAll(".poster-editor").forEach(editor => {
        editor.querySelector(".poster-save").addEventListener("click", () => saveCategoryImage(editor));
    });
    cancelEditButton.addEventListener("click", resetForm);
    document.getElementById("refreshProducts").addEventListener("click", async () => {
        try {
            await loadProducts();
            showStatus("Product list refreshed.", "success");
        } catch (error) {
            showStatus(`Could not load products: ${error.message}`, "error");
        }
    });
    document.getElementById("signOut").addEventListener("click", async () => {
        const { error } = await client.auth.signOut();
        if (error) {
            showStatus(`Could not sign out: ${error.message}`, "error");
            return;
        }
        currentUser = null;
        dashboard.hidden = true;
        loginPanel.hidden = false;
        showStatus("You are signed out.", "success");
    });

    client.auth.getSession().then(async ({ data, error }) => {
        if (error) {
            showStatus(`Could not restore your session: ${error.message}`, "error");
        } else if (data.session) {
            try {
                await openDashboard(data.session);
            } catch (sessionError) {
                showStatus(sessionError.message, "error");
            }
        }
    });
}
