// --- Utility Functions (exposed globally for HTML onclick) ---

// Mobile Menu Logic with Slide Animation
function toggleMenu() {
    const overlay = document.getElementById('mobile-menu-overlay');
    const panel = document.getElementById('mobile-menu-panel');
    const isClosed = overlay.classList.contains('hidden');

    if (isClosed) {
        // Open
        overlay.classList.remove('hidden');
        // Force reflow
        void overlay.offsetWidth;
        overlay.classList.remove('opacity-0');
        panel.classList.remove('translate-x-full');
        document.body.style.overflow = 'hidden';
    } else {
        // Close
        overlay.classList.add('opacity-0');
        panel.classList.add('translate-x-full');
        document.body.style.overflow = '';
        setTimeout(() => {
            overlay.classList.add('hidden');
        }, 300);
    }
}

// Expose toggleMenu globally for inline onclick attributes
window.toggleMenu = toggleMenu;

// ==========================================
// 🚀 THREE.JS 3D  VIEWER & ANIMATION LOGIC
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    initThreeJS();
    initGSAP();
});

function initThreeJS() {
    const canvas = document.getElementById('hero-canvas');
    if (!canvas) return;

    // SCENE SETUP
    const scene = new THREE.Scene();
    // No background color = transparent

    // CAMERA
    const camera = new THREE.PerspectiveCamera(45, canvas.clientWidth / canvas.clientHeight, 0.1, 100);
    camera.position.z = 6;
    camera.position.y = 0.5;

    // RENDERER
    const renderer = new THREE.WebGLRenderer({
        canvas: canvas,
        alpha: true,
        antialias: true
    });
    renderer.setSize(canvas.clientWidth, canvas.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;

    // LIGHTING (Studio Setup)
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 1.5);
    dirLight.position.set(5, 5, 5);
    scene.add(dirLight);

    const blueLight = new THREE.PointLight(0x2563EB, 2, 10);
    blueLight.position.set(-2, 1, 2);
    scene.add(blueLight);

    // MOCKUP OBJECT: Futuristic Glass Prism (Placeholder for Projector GLB)
    const geometry = new THREE.IcosahedronGeometry(1.4, 0);
    const material = new THREE.MeshPhysicalMaterial({
        color: 0xffffff,
        metalness: 0.1,
        roughness: 0.05,
        transmission: 0.9, // Glass effect
        thickness: 1.5,
        clearcoat: 1,
        clearcoatRoughness: 0.1,
    });

    const prism = new THREE.Mesh(geometry, material);
    scene.add(prism);

    // Inner Core (Neon)
    const coreGeo = new THREE.OctahedronGeometry(0.8);
    const coreMat = new THREE.MeshBasicMaterial({
        color: 0x4F46E5,
        wireframe: true
    });
    const core = new THREE.Mesh(coreGeo, coreMat);
    prism.add(core);

    // ANIMATION LOOP
    const clock = new THREE.Clock();

    function animate() {
        requestAnimationFrame(animate);

        const time = clock.getElapsedTime();

        // Auto Rotate
        prism.rotation.y += 0.005;
        prism.rotation.x = Math.sin(time * 0.5) * 0.1;

        // Float Effect
        prism.position.y = Math.sin(time * 0.8) * 0.2;

        // Pulse Core
        const scale = 1 + Math.sin(time * 2) * 0.1;
        core.scale.set(scale, scale, scale);

        renderer.render(scene, camera);
    }
    animate();

    // RESIZE HANDLER
    window.addEventListener('resize', () => {
        // Look up canvas parent dimensions to resize properly if needed
        const width = canvas.clientWidth;
        const height = canvas.clientHeight;

        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        renderer.setSize(width, height, false); // false = don't set style width/height
    });

    // MOUSE INTERACTION (Parallax)
    let mouseX = 0;
    let mouseY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = (e.clientX / window.innerWidth) * 2 - 1;
        mouseY = -(e.clientY / window.innerHeight) * 2 + 1;

        // Subtle tilt based on mouse position
        gsap.to(prism.rotation, {
            x: mouseY * 0.2, // limit tilt
            z: mouseX * 0.2,
            duration: 1
        });
    });
}

function initGSAP() {
    gsap.registerPlugin(ScrollTrigger);

    // Hero Text Stagger
    gsap.from(".hero-title", {
        y: 100,
        opacity: 0,
        duration: 1,
        ease: "power4.out",
        delay: 0.2
    });

    gsap.from(".hero-subtitle", {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        delay: 0.4
    });

    gsap.from(".hero-cta", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: "back.out(1.7)",
        delay: 0.6
    });

    // Scroll Animations for Sections
    gsap.utils.toArray('section h2').forEach(heading => {
        gsap.from(heading, {
            scrollTrigger: {
                trigger: heading,
                start: "top 80%",
                toggleActions: "play none none reverse"
            },
            y: 50,
            opacity: 0,
            duration: 1
        });
    });

    // Product Cards Pop-in
    gsap.utils.toArray('.product-card').forEach((card, i) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: "top 90%"
            },
            y: 50,
            opacity: 0,
            duration: 0.6,
            delay: i * 0.1 // Stagger effect
        });
    });
}

// --- Data ---
// Product Data - Projectors
const products = [
    {
        id: 'p1',
        name: 'CinemaX 4K Pro',
        price: 45000,
        image: 'assets/projector_4k.png',
        badge: 'Best Seller'
    },
    {
        id: 'p2',
        name: 'PocketBeam Mini',
        price: 12500,
        image: 'assets/projector_mini.png',
        badge: 'Portable'
    },
    {
        id: 'p3',
        name: 'LaserThrow Ultra',
        price: 120000,
        image: 'assets/projector_laser.png',
        badge: 'Premium'
    },
    {
        id: 'p4',
        name: 'OfficeMate X1',
        price: 28000,
        image: 'assets/projector_4k.png',
        badge: 'Business'
    }
];

// --- Core Application Logic ---

let cart = {};
// NEW GLOBAL STATE FOR DISCOUNT
let discountPercentage = 0;
const VALID_COUPON_CODE = 'FTTECH25'; // 25% Off
const MIN_PURCHASE = 10000;

// DOM elements
const cartCountEl = document.getElementById('cart-count');
const cartTotalEl = document.getElementById('cart-total');
const cartItemsListEl = document.getElementById('cart-items-list');
const emptyCartMessageEl = document.getElementById('empty-cart-message');
const checkoutBtn = document.getElementById('checkout-btn');
const successMessageEl = document.getElementById('success-message');
const checkoutModal = document.getElementById('checkout-modal');
const numberErrorEl = document.getElementById('number-error');
const productsContainerEl = document.getElementById('products-container'); // NEW

// PRICE BREAKDOWN ELEMENTS (MAIN)
const rawTotalEl = document.getElementById('raw-total');
const discountDisplayEl = document.getElementById('discount-display');
const discountAmountEl = document.getElementById('discount-amount');

// PRICE BREAKDOWN ELEMENTS (MODAL)
const modalRawTotalEl = document.getElementById('modal-raw-total');
const modalDiscountDisplayEl = document.getElementById('modal-discount-display');
const modalDiscountAmountEl = document.getElementById('modal-discount-amount');
const modalCartTotalEl = document.getElementById('modal-cart-total');
const couponInput = document.getElementById('coupon-input');
const applyCouponBtn = document.getElementById('apply-coupon-btn');
const couponMessageEl = document.getElementById('coupon-message');

// STICKY BAR ELEMENTS
const stickyCheckoutBar = document.getElementById('sticky-checkout-bar');
const stickyItemCountEl = document.getElementById('sticky-item-count');
const stickyCartTotalEl = document.getElementById('sticky-cart-total');

// COUPON ELEMENTS
const copyNotificationEl = document.getElementById('copy-notification');


/**
 * Formats a number to English currency format (e.g., 1,200.00).
 */
function formatToBengali(number) {
    return number.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

/**
 * Converts integer to English string.
 * Kept function name to avoid breaking calls, but returns English.
 */
function numberToBengali(number) {
    return number.toString();
}

/**
 * Renders the product list dynamically.
 */
function renderProducts() {
    if (!productsContainerEl) return;
    productsContainerEl.innerHTML = ''; // Clear container

    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'premium-card group bg-white';

        // Generate random rating for demo (4.0 to 5.0)
        const rating = (Math.random() * (5.0 - 4.5) + 4.5).toFixed(1);
        const reviews = Math.floor(Math.random() * 50) + 10;

        productCard.innerHTML = `
            <div class="relative h-72 bg-gray-50 flex items-center justify-center p-8 overflow-hidden group-hover:bg-blue-50/30 transition-colors">
                <!-- Floating Badge -->
                <span class="absolute top-4 left-4 bg-white/90 backdrop-blur text-primary text-xs font-bold px-3 py-1.5 rounded-full card-badge-glow border border-primary/20 z-10">
                    ${product.badge}
                </span>

                <!-- Wishlist Heart -->
                <button class="absolute top-4 right-4 p-2 rounded-full bg-white/80 hover:bg-white text-gray-400 hover:text-red-500 transition-all z-10 heart-btn shadow-sm hover:shadow-md" onclick="this.classList.toggle('active')">
                    <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
                </button>

                <!-- Product Image -->
                <img src="${product.image}" alt="${product.name}" class="w-48 transform transition duration-500 group-hover:-translate-y-4 group-hover:scale-110 drop-shadow-xl">

                <!-- Slide Up Quick Add Button -->
                <button class="absolute bottom-4 left-4 right-4 bg-primary text-white py-3 rounded-xl font-bold text-sm shadow-lg shadow-blue-500/30 slide-up-btn hover:bg-blue-700 transition flex items-center justify-center space-x-2 add-to-cart-btn z-20"
                    data-id="${product.id}"
                    data-name="${product.name}"
                    data-price="${product.price}">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path></svg>
                    <span>Quick Add</span>
                </button>
            </div>

            <div class="p-6">
                <!-- Star Rating -->
                <div class="flex items-center space-x-1 mb-2 star-rating">
                    <svg class="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>
                    <span class="text-xs font-bold text-slate-700">${rating}</span>
                    <span class="text-xs text-slate-400">(${reviews})</span>
                </div>

                <h3 class="text-lg font-bold text-slate-900 mb-2 truncate group-hover:text-primary transition-colors">${product.name}</h3>
                
                <div class="flex items-end justify-between">
                    <div class="flex flex-col">
                        <span class="text-xs text-slate-400 font-medium line-through">৳ ${(product.price * 1.2).toLocaleString()}</span>
                        <span class="text-2xl font-bold text-slate-900">৳ ${product.price.toLocaleString()}</span>
                    </div>
                </div>
            </div>
        `;
        productsContainerEl.appendChild(productCard);
    });

    // Re-attach event listeners since buttons were just created
    document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
        btn.addEventListener('click', handleAddToCart);
    });
}

/**
 * Animates a numerical value from start to end over duration.
 */
function animateValue(obj, start, end, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        obj.innerHTML = Math.floor(progress * (end - start) + start).toLocaleString();
        if (progress < 1) {
            window.requestAnimationFrame(step);
        } else {
            obj.innerHTML = formatToBengali(end);
        }
    };
    window.requestAnimationFrame(step);
}

/**
 * Renders the current state of the cart to the UI, applying discount if applicable.
 */
function updateCartUI() {
    let totalItems = 0;
    let rawTotal = 0;

    cartItemsListEl.innerHTML = ''; // Clear existing items
    const itemEntries = Object.entries(cart);

    itemEntries.forEach(([id, item]) => {
        totalItems += item.quantity;
        rawTotal += item.price * item.quantity;

        // Renders the cart item dynamically
        const itemEl = document.createElement('div');
        itemEl.className = 'flex flex-col sm:flex-row justify-between items-start sm:items-center text-slate-700 border-b border-slate-100 py-4 transition hover:bg-white/50 px-3 rounded-lg'; // Increased padding
        itemEl.innerHTML = `
            <div class="flex items-center space-x-4">
                 <div class="bg-blue-50 p-3 rounded-xl text-primary shadow-sm">
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path></svg>
                 </div>
                 <span class="text-lg font-bold text-slate-900 tracking-tight">${item.name}</span> <!-- Larger Text -->
            </div>
            
            <div class="flex items-center space-x-6 mt-3 sm:mt-0">
                <!-- Spring Quantity Controls -->
                <div class="flex items-center bg-slate-50 rounded-lg p-1 border border-slate-200">
                    <button onclick="decreaseQuantity('${id}')" class="w-8 h-8 flex items-center justify-center bg-white rounded-md shadow-sm hover:shadow-md text-slate-600 font-bold quantity-anim text-lg">-</button>
                    <span class="text-base font-bold w-10 text-center text-slate-800">${numberToBengali(item.quantity)}</span>
                    <button onclick="increaseQuantity('${id}')" class="w-8 h-8 flex items-center justify-center bg-white rounded-md shadow-sm hover:shadow-md text-primary font-bold quantity-anim text-lg">+</button>
                </div>
                
                <!-- Price -->
                <span class="text-base font-bold w-24 text-right text-slate-700">৳ ${formatToBengali(item.price * item.quantity)}</span>
                
                <!-- Remove Button -->
                <button onclick="removeItem('${id}')" class="text-red-400 hover:text-red-600 transition p-2 hover:bg-red-50 rounded-full group">
                    <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 group-hover:scale-110 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                </button>
            </div>
        `;
        cartItemsListEl.appendChild(itemEl);
    });

    // --- Discount Calculation ---
    let finalPrice = rawTotal;
    let discount = 0;
    let isDiscountApplicable = discountPercentage > 0 && rawTotal >= MIN_PURCHASE;

    if (isDiscountApplicable) {
        discount = rawTotal * (discountPercentage / 100);
        finalPrice = rawTotal - discount;
    } else {
        if (discountPercentage > 0) {
            discountPercentage = 0;
            if (typeof couponInput !== 'undefined') {
                couponInput.value = '';
                couponInput.disabled = false;
                applyCouponBtn.disabled = false;
                couponMessageEl.textContent = '';
            }
        }
    }

    // --- Update UI Elements (Main) ---
    if (itemEntries.length === 0) {
        if (emptyCartMessageEl) emptyCartMessageEl.style.display = 'block';
        if (checkoutBtn) checkoutBtn.disabled = true;
        if (stickyCheckoutBar) stickyCheckoutBar.classList.add('hidden');
    } else {
        if (emptyCartMessageEl) emptyCartMessageEl.style.display = 'none';
        if (checkoutBtn) checkoutBtn.disabled = false;
        if (stickyCheckoutBar) stickyCheckoutBar.classList.remove('hidden');
    }

    // Update Price Breakdown (with Count Up Check)
    // We use animateValue if the jump is significant, otherwise direct set
    // --- UI Update Logic (Foolproof) ---
    // Re-select elements transparently to fix any reference issues
    const currentRawTotalEl = document.getElementById('raw-total');
    const currentCartTotalEl = document.getElementById('cart-total');

    if (currentRawTotalEl) {
        currentRawTotalEl.textContent = formatToBengali(rawTotal);
    }

    if (currentCartTotalEl) {
        currentCartTotalEl.textContent = formatToBengali(finalPrice);
    }

    // Also update sticky totals
    if (typeof stickyCartTotalEl !== 'undefined' && stickyCartTotalEl) {
        stickyCartTotalEl.textContent = formatToBengali(finalPrice);
    }

    if (isDiscountApplicable) {
        discountDisplayEl.classList.remove('hidden');
        discountDisplayEl.classList.add('active'); // Slide down
        discountAmountEl.textContent = `- ৳ ${formatToBengali(discount)}`;

        if (typeof modalDiscountDisplayEl !== 'undefined') {
            modalDiscountDisplayEl.classList.remove('hidden');
            modalDiscountAmountEl.textContent = `- ৳ ${formatToBengali(discount)}`;
        }
    } else {
        discountDisplayEl.classList.remove('active');
        setTimeout(() => discountDisplayEl.classList.add('hidden'), 500); // Wait for transition

        if (typeof modalDiscountDisplayEl !== 'undefined') modalDiscountDisplayEl.classList.add('hidden');
    }

    // Update UI Elements (Header and Sticky Bar)
    if (typeof stickyItemCountEl !== 'undefined') stickyItemCountEl.textContent = numberToBengali(totalItems);
    if (typeof stickyCartTotalEl !== 'undefined') stickyCartTotalEl.textContent = formatToBengali(finalPrice);
    cartCountEl.textContent = numberToBengali(totalItems);

    // Update Modal UI
    if (typeof modalRawTotalEl !== 'undefined') modalRawTotalEl.textContent = formatToBengali(rawTotal);
    if (typeof modalCartTotalEl !== 'undefined') modalCartTotalEl.textContent = formatToBengali(finalPrice);
}

/**
 * Handles the click event for 'Add to Cart' buttons.
 */
function handleAddToCart(event) {
    const button = event.currentTarget;
    const id = button.getAttribute('data-id');
    const name = button.getAttribute('data-name');
    const price = parseInt(button.getAttribute('data-price'));

    if (cart[id]) {
        cart[id].quantity += 1;
    } else {
        cart[id] = { id, name, price, quantity: 1 };
    }

    updateCartUI();
    showSuccessMessage();
}

// --- Cart Control Functions ---
function increaseQuantity(id) {
    if (cart[id]) {
        cart[id].quantity += 1;
        updateCartUI();
    }
}

function decreaseQuantity(id) {
    if (cart[id] && cart[id].quantity > 1) {
        cart[id].quantity -= 1;
    } else if (cart[id] && cart[id].quantity === 1) {
        delete cart[id];
    }
    updateCartUI();
}

function removeItem(id) {
    if (cart[id]) {
        delete cart[id];
        updateCartUI();
    }
}

/**
 * Shows a temporary success message in the corner.
 */
function showSuccessMessage() {
    clearTimeout(window.successTimer);
    successMessageEl.classList.remove('hidden', 'fade-out');

    window.successTimer = setTimeout(() => {
        successMessageEl.classList.add('fade-out');
        setTimeout(() => {
            successMessageEl.classList.add('hidden');
            successMessageEl.classList.remove('fade-out');
        }, 500);
    }, 2000);
}

// --- Coupon Code Functionality (Main Bar Copy) ---
function copyCouponCode() {
    const code = document.getElementById('coupon-code').textContent.trim();
    const tempInput = document.createElement('input');
    document.body.appendChild(tempInput);
    tempInput.setAttribute('value', code);
    tempInput.select();
    document.execCommand('copy');
    document.body.removeChild(tempInput);

    // Show notification
    copyNotificationEl.classList.remove('hidden');
    setTimeout(() => {
        copyNotificationEl.classList.add('hidden');
    }, 1500);
}

// --- Coupon Modal Functions ---
const couponModal = document.getElementById('coupon-modal');

function openCouponModal() {
    couponModal.classList.remove('hidden');
    setTimeout(() => {
        couponModal.classList.add('active');
    }, 10);
}

function closeCouponModal() {
    couponModal.classList.remove('active');
    setTimeout(() => {
        couponModal.classList.add('hidden');
    }, 300);
}

function copyModalCouponCode() {
    const code = document.getElementById('modal-coupon-code').textContent.trim();
    const tempInput = document.createElement('input');
    document.body.appendChild(tempInput);
    tempInput.setAttribute('value', code);
    tempInput.select();
    document.execCommand('copy');
    document.body.removeChild(tempInput);

    // Show notification
    copyNotificationEl.textContent = 'কুপন কোড (SOHAN420) কপি করা হয়েছে!';
    copyNotificationEl.classList.remove('hidden');
    setTimeout(() => {
        copyNotificationEl.classList.add('hidden');
    }, 1500);
}

function closeFloatingDiscount(event) {
    if (event) event.stopPropagation();
    document.getElementById('floating-discount-card').style.display = 'none';
}

// --- Coupon Application Logic ---
function applyCoupon() {
    const coupon = couponInput.value.trim().toUpperCase();
    let rawTotal = Object.values(cart).reduce((sum, item) => sum + (item.price * item.quantity), 0);

    if (rawTotal < MIN_PURCHASE) {
        couponMessageEl.className = 'text-xs mt-1 text-red-600';
        couponMessageEl.textContent = `কুপনটি ব্যবহার করতে ৳ ${formatToBengali(MIN_PURCHASE)} টাকার বেশি কেনাকাটা করতে হবে।`;
        discountPercentage = 0;
        updateCartUI();
        return;
    }

    if (coupon === VALID_COUPON_CODE) {
        discountPercentage = 20;
        couponMessageEl.className = 'text-xs mt-1 text-green-600 font-semibold';
        couponMessageEl.textContent = `কুপন সফল! আপনি ২০% ছাড় পেয়েছেন।`;
        couponInput.disabled = true;
        applyCouponBtn.disabled = true;
    } else {
        discountPercentage = 0;
        couponMessageEl.className = 'text-xs mt-1 text-red-600';
        couponMessageEl.textContent = 'ভুল কুপন কোড।';
        couponInput.disabled = false;
        applyCouponBtn.disabled = false;
    }
    updateCartUI();
}

// --- Checkout Modal Functions ---

function openCheckoutModal() {
    if (Object.keys(cart).length === 0) {
        return;
    }
    // Reset modal specific elements before opening
    numberErrorEl.classList.add('hidden');

    // Ensure coupon input state reflects current global state
    if (discountPercentage > 0) {
        couponInput.value = VALID_COUPON_CODE;
        couponInput.disabled = true;
        applyCouponBtn.disabled = true;
        couponMessageEl.className = 'text-xs mt-1 text-green-600 font-semibold';
        couponMessageEl.textContent = `কুপন (${VALID_COUPON_CODE}) সফলভাবে প্রয়োগ করা আছে।`;
    } else {
        couponInput.value = '';
        couponInput.disabled = false;
        applyCouponBtn.disabled = false;
        couponMessageEl.textContent = '';
    }

    updateCartUI(); // Update final price/breakdown before modal opens

    checkoutModal.classList.remove('hidden');
    setTimeout(() => {
        checkoutModal.classList.add('active');
    }, 10);
}

function closeCheckoutModal() {
    checkoutModal.classList.remove('active');
    setTimeout(() => {
        checkoutModal.classList.add('hidden');
    }, 300);
}

function handleOrderSubmission(event) {
    event.preventDefault();

    const name = document.getElementById('customer-name').value;
    const numberInput = document.getElementById('customer-number');
    const number = numberInput.value.trim();
    const address = document.getElementById('customer-address').value;
    const total = cartTotalEl.textContent; // Final price from main display
    const submitButton = event.submitter;

    // 11-Digit Validation
    const numberPattern = /^[0-9]{11}$/;

    if (!numberPattern.test(number)) {
        numberErrorEl.classList.remove('hidden');
        numberInput.reportValidity();
        return;
    }
    numberErrorEl.classList.add('hidden');

    submitButton.disabled = true;
    submitButton.textContent = 'অর্ডার প্রক্রিয়া চলছে...';

    // --- START OF REQUIRED CHANGE FOR GOOGLE FORM DATA ---

    // Create a human-readable summary string of the cart items
    const orderDetailsArray = Object.values(cart).map(item => {
        return `${item.name} (${numberToBengali(item.quantity)}টি x ৳${formatToBengali(item.price)})`;
    });
    const orderSummary = orderDetailsArray.join('; ');

    // --- END OF REQUIRED CHANGE FOR GOOGLE FORM DATA ---

    setTimeout(() => {
        // --------------------------
        // ✅ Google Form Submission (Simulated, as actual submission is outside control)
        // --------------------------
        const formData = new FormData();
        formData.append('entry.260989365', name);       // Name field
        formData.append('entry.1366617880', number);    // Phone field
        formData.append('entry.1200344149', address);   // Address field

        // --- UPDATED: Pass the clean string instead of the raw JSON object ---
        formData.append('entry.2023324239', orderSummary); // Order details as clean string
        // ---------------------------------------------------------------------

        formData.append('entry.1477066146', total);      // Total price

        // Using fetch with no-cors mode, as cross-origin POST to Google Forms is restricted
        fetch('https://docs.google.com/forms/d/e/1FAIpQLSdX46pqs5XZbpBUTUIXjIHIb1XxmT-Axp7mE_NCNHzB67xlDQ/formResponse', {
            method: 'POST',
            mode: 'no-cors',
            body: formData
        })
            .then(() => {
                console.log('✅ Google Form submission attempt initiated (no-cors mode)');
            })
            .catch(err => {
                console.error('❌ Google Form submission failed', err);
            });

        // --------------------------
        // Confirmation Message Box 
        // --------------------------
        const confirmationBox = document.createElement('div');
        confirmationBox.className = 'fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-[60]';
        confirmationBox.innerHTML = `
                <div class="bg-white p-6 rounded-lg shadow-2xl max-w-sm w-full text-center">
                    <h4 class="text-xl font-bold text-green-600 mb-3">✅ সফলভাবে অর্ডার করা হয়েছে!</h4>
                    <p class="text-gray-700 mb-4 font-semibold">পরিশোধযোগ্য মূল্য: ৳ ${total}</p>
                    <p class="text-sm text-gray-600 mb-4 text-left break-words">আপনার দেওয়া তথ্য: <br> 
                        নাম: ${name} <br> ফোন: ${number} <br> ঠিকানা: ${address.substring(0, 50)}...</p>
                    <p class="text-sm text-gray-500">আপনাকে খুব দ্রুত কল করে অর্ডারটি নিশ্চিত করা হবে।</p>
                    <button class="btn-primary mt-4 px-4 py-2 rounded-lg" onclick="this.closest('.fixed').remove(); closeCheckoutModal(); window.location.reload();">ধন্যবাদ! (পেজ রিফ্রেশ করুন)</button>
                </div>
            `;
        document.body.appendChild(confirmationBox);

        // Clear the cart locally and reset state
        cart = {};
        discountPercentage = 0;
        updateCartUI();
        document.getElementById('checkout-form').reset();

        submitButton.disabled = false;
        submitButton.textContent = 'অর্ডার নিশ্চিত করুন';
    }, 1500);
}


// --- Initialization ---

// Simple Intersection Observer for animation (Professional touch)
const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in-active');
            entry.target.style.animationPlayState = 'running';
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

document.addEventListener('DOMContentLoaded', () => {

    // 0. Render Products Dynamically
    renderProducts();

    // 1. Attach event listeners to all 'Add to Cart' buttons (Now dynamic)
    // Since elements are created dynamically, we can't just select them immediately after function call if we were using async, 
    // but since it's synchronous here, it is fine.
    const addToCartButtons = document.querySelectorAll('.add-to-cart-btn');
    addToCartButtons.forEach(button => {
        button.addEventListener('click', handleAddToCart);
    });

    // 2. Attach open function to checkout button
    document.getElementById('checkout-btn').addEventListener('click', openCheckoutModal);


    // 3. Initialize the cart display
    updateCartUI();

    // 4. Set up animations for sections (Initial delay is in the HTML style attribute)
    document.querySelectorAll('.animate-fade-in').forEach(section => {
        // Remove initial opacity and transform styles to rely on Intersection Observer
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        observer.observe(section);
    });

    // 5. Attach event listener for mobile menu button
    document.getElementById('mobile-menu-btn').addEventListener('click', toggleMenu);

    // 6. Search Functionality (New)
    const searchInput = document.getElementById('search-input');
    const searchDropdown = document.getElementById('search-dropdown');
    const searchResults = document.getElementById('search-results');

    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase();

            if (query.length === 0) {
                searchDropdown.classList.add('hidden');
                return;
            }

            const filteredProducts = products.filter(product =>
                product.name.toLowerCase().includes(query) ||
                product.badge.toLowerCase().includes(query)
            );

            if (filteredProducts.length > 0) {
                searchResults.innerHTML = filteredProducts.map(product => `
                    <div class="flex items-center space-x-3 p-3 hover:bg-slate-50 cursor-pointer rounded-lg transition" onclick="window.location.hash = 'product-grid'">
                        <img src="${product.image}" class="w-10 h-10 object-contain bg-white rounded-md border border-slate-100">
                        <div>
                            <div class="text-sm font-bold text-slate-800">${product.name}</div>
                            <div class="text-xs text-slate-500">৳ ${product.price.toLocaleString()}</div>
                        </div>
                    </div>
                `).join('');
                searchDropdown.classList.remove('hidden');
            } else {
                searchResults.innerHTML = '<div class="p-3 text-sm text-slate-500 text-center">No products found.</div>';
                searchDropdown.classList.remove('hidden');
            }
        });

        // Close dropdown when clicking outside
        document.addEventListener('click', (e) => {
            if (!searchInput.contains(e.target) && !searchDropdown.contains(e.target)) {
                searchDropdown.classList.add('hidden');
            }
        });
    }
});


// --- Utility Functions (exposed globally for HTML onclick) ---
window.increaseQuantity = increaseQuantity;
window.decreaseQuantity = decreaseQuantity;
window.removeItem = removeItem;
window.handleOrderSubmission = handleOrderSubmission;
window.closeCheckoutModal = closeCheckoutModal;
window.openCheckoutModal = openCheckoutModal;
window.copyCouponCode = copyCouponCode;
window.closeFloatingDiscount = closeFloatingDiscount;
window.openCouponModal = openCouponModal;
window.closeCouponModal = closeCouponModal;
window.copyModalCouponCode = copyModalCouponCode;
window.applyCoupon = applyCoupon;