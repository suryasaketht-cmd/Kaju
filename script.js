document.addEventListener('DOMContentLoaded', (event) => {
    // Modal elements
    const descModal = document.getElementById('desc-modal');
    const weightModal = document.getElementById('weight-modal');
    const closeDescBtn = document.querySelector('#desc-modal .close-btn');
    const closeWeightBtn = document.querySelector('#weight-modal .close-btn');

    // Product data (moved from Python to JS)
    const productsData = {
        'almonds': { name: 'Almonds', image: 'badam.jpg', prices: { '500g': 450, '1kg': 850 }, desc: 'Rich in healthy fats, protein, and vitamin E, almonds support heart health and brain function. Their crunchy texture makes them a popular snack, while their versatility shines in baking and milk production. Originating from the Middle East, they’re packed with antioxidants, aiding in reducing inflammation.' },
        'cashews': { name: 'Cashews', image: 'cashew.jpg', prices: { '500g': 500, '1kg': 950 }, desc: 'Creamy and mildly sweet, cashews are a good source of magnesium and copper, promoting bone health and immunity. Native to Brazil, they’re often used in curries, desserts, and vegan cheese. Their high calorie content makes them an energy-boosting snack when consumed in moderation.' },
        'walnuts': { name: 'Walnuts', image: 'walnut.jpg', prices: { '500g': 600, '1kg': 1100 }, desc: 'With a unique brain-like shape, walnuts are high in omega-3 fatty acids and antioxidants, benefiting heart and cognitive health. Originating from Persia, they add a rich, earthy flavor to salads and baked goods, making them a nutritious addition to any diet.' },
        'dry_grapes': { name: 'Dry Grapes', image: 'drygrapes.jpg', prices: { '500g': 250, '1kg': 480 }, desc: 'These succulent dry grapes, or raisins, come from the lush vineyards of Nashik...Originating from the Mediterranean region, they are rich in iron, antioxidants, and dietary fiber, supporting blood health, digestion, and overall energy levels. With a sweet-tart flavor, raisins are a versatile ingredient, enhancing baked goods, cereals, trail mixes, and even savory dishes. Their compact size makes them a convenient, healthy snack, though moderation is key due to their high natural sugar content. About 100 words cover their essence!' },
        'figs': { name: 'Figs', image: 'figs.jpg', prices: { '500g': 700, '1kg': 1350 }, desc: 'Our organic dried figs are sourced from dedicated farms in Turkey...Dried figs are sweet, chewy fruits derived from the fig tree, native to the Mediterranean and Middle East. Rich in fiber, calcium, and antioxidants, they support digestion, bone health, and combat oxidative stress. With a unique honey-like flavor and soft texture, dried figs are excellent in desserts, energy bars, or eaten alone as a nutritious snack. They also contain natural sugars and potassium, offering a quick energy boost. Moderation is advised due to their high calorie content.' },
        'dates': { name: 'Dates', image: 'dates.jpg', prices: { '500g': 350, '1kg': 650 }, desc: 'Experience the authentic taste of the Middle East with our premium dates...Naturally sweet and chewy, dates are a great source of natural sugars, fiber, and potassium, providing quick energy. Originating from the Middle East, they’re a staple in desserts, energy bars, and as a sugar substitute, offering a healthy indulgence.' },
        'pistachios': { name: 'Pistachios', image: 'pista.jpg', prices: { '500g': 800, '1kg': 1500 }, desc: 'Our pistachios are premium, lightly roasted, and salted kernels from Iran...Known for their vibrant green hue, pistachios are rich in potassium and fiber, supporting digestion and heart health. Hailing from the Middle East, their slightly sweet taste makes them a favorite in snacks, ice creams, and even savory dishes when shelled.' }
    };

    // Populate products on index.html
    if (document.getElementById('products-grid')) {
        const grid = document.getElementById('products-grid');
        for (const [id, product] of Object.entries(productsData)) {
            const card = document.createElement('div');
            card.className = 'product-card';
            card.innerHTML = `
                <img src="${product.image}" alt="${product.name}" class="product-image" onclick="openDescModal('${id}')">
                <h2>${product.name}</h2>
                <div class="prices">
                    <p>500g: ₹${product.prices['500g']}</p>
                    <p>1kg: ₹${product.prices['1kg']}</p>
                </div>
                <button class="add-to-cart-btn" onclick="openWeightModal('${id}', '${product.name}')">Add to Cart</button>
            `;
            grid.appendChild(card);
        }
    }

    // Description Modal Functions
    window.openDescModal = (productId) => {
        const product = productsData[productId];
        if (product) {
            document.getElementById('modal-title').innerText = `About Our ${product.name}`;
            document.getElementById('modal-desc').innerText = product.desc;
            descModal.style.display = 'block';
        }
    };

    window.closeDescModal = () => {
        descModal.style.display = 'none';
    };

    // Weight Selection Modal Functions
    window.openWeightModal = (productId, productName) => {
        document.getElementById('product-id-input').value = productId;
        document.getElementById('weight-modal-title').innerText = `Select Weight for ${productName}`;
        weightModal.style.display = 'block';
    };

    window.closeWeightModal = () => {
        weightModal.style.display = 'none';
    };

    // Close modal if clicked outside
    window.onclick = (e) => {
        if (e.target == descModal) closeDescModal();
        if (e.target == weightModal) closeWeightModal();
    };

    // Weight selection and cart addition
    window.selectWeight = (weight) => {
        const productId = document.getElementById('product-id-input').value;
        addToCart(productId, weight);
        closeWeightModal();
    };

    function addToCart(productId, weight) {
        const product = productsData[productId];
        const price = product.prices[weight];
        let cart = JSON.parse(localStorage.getItem('cart')) || [];
        let item = cart.find(i => i.id === productId && i.weight === weight);
        if (item) {
            item.quantity += 1;
        } else {
            cart.push({ id: productId, name: product.name, weight, price, quantity: 1, image: product.image });
        }
        localStorage.setItem('cart', JSON.stringify(cart));
        showFlash(`Added ${weight} of ${product.name} to your cart!`, 'success');
    }

    // Place order
    window.placeOrder = () => {
        const name = document.getElementById('name').value;
        const contact = document.getElementById('contact').value;
        const address = document.getElementById('address').value;
        const cart = JSON.parse(localStorage.getItem('cart')) || [];
        if (!name || !contact || !address || cart.length === 0) {
            showFlash('Please fill in all fields and ensure your cart is not empty.', 'error');
            return;
        }
        const orderDetails = cart.map(item => `${item.quantity} x ${item.name} (${item.weight})`).join('; ');
        const totalAmount = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
        let orders = JSON.parse(localStorage.getItem('orders')) || [];
        orders.push({ Name: name, Contact: contact, Address: address, OrderDetails: orderDetails, TotalAmount: totalAmount });
        localStorage.setItem('orders', JSON.stringify(orders));
        localStorage.removeItem('cart');
        window.location.href = 'success.html';
    };

    // Flash messages
    function showFlash(message, category) {
        let flashes = document.querySelector('.flash-messages');
        if (!flashes) {
            flashes = document.createElement('div');
            flashes.className = 'flash-messages';
            document.body.appendChild(flashes);
        }
        const flash = document.createElement('div');
        flash.className = `flash ${category}`;
        flash.innerText = message;
        flashes.appendChild(flash);
        setTimeout(() => {
            flash.style.opacity = '0';
            setTimeout(() => flash.remove(), 500);
        }, 3000);
    }

    // Load cart on cart.html
    if (document.getElementById('cart-table-body')) {
        loadCart();
    }

    function loadCart() {
        const cart = JSON.parse(localStorage.getItem('cart')) || [];
        const tbody = document.getElementById('cart-table-body');
        tbody.innerHTML = '';
        let total = 0;
        if (cart.length === 0) {
            document.querySelector('.cart-items').innerHTML = '<p class="empty-cart-message">Your cart is empty. Go find some goodies!</p>';
            return;
        }
        cart.forEach(item => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td><div class="product-info"><img src="${item.image}" alt="${item.name}">${item.name}</div></td>
                <td>${item.weight}</td>
                <td>${item.quantity}</td>
                <td>₹${item.price}</td>
                <td>₹${item.price * item.quantity}</td>
            `;
            tbody.appendChild(row);
            total += item.price * item.quantity;
        });
        document.getElementById('cart-total').innerText = `Total: ₹${total}`;
    }

    // Load orders on orders.html
    if (document.getElementById('orders-table-body')) {
        loadOrders();
    }

    function loadOrders() {
        const orders = JSON.parse(localStorage.getItem('orders')) || [];
        const tbody = document.getElementById('orders-table-body');
        tbody.innerHTML = '';
        if (orders.length === 0) {
            document.querySelector('.orders-page').innerHTML = '<p>You have not placed any orders yet.</p>';
            return;
        }
        orders.reverse().forEach(order => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${order.Name}</td>
                <td>${order.Contact}</td>
                <td>${order.Address}</td>
                <td>${order.OrderDetails}</td>
                <td>₹${order.TotalAmount}</td>
            `;
            tbody.appendChild(row);
        });
    }
});