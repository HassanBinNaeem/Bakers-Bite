// Complete JS By Abdul Ghaffar
// Function to add products to the wish list

var count = 0 
var authenticated = false
function addTocard(price, productName,modalqty,imageurl) {
  
    // Set default quantity as 1 if quantity input is not required
    const quantity = 1;

    // Create a product object
    const product = {
        name: productName,
        price: price,
        quantity: quantity,
        total: price * quantity,
        image:imageurl
    };

    // Retrieve current wish list from localStorage
    let wishList = JSON.parse(localStorage.getItem("wishList")) || [];

    // Check if the product already exists in the wish list
    const existingProductIndex = wishList.findIndex((item) => item.name === product.name);
    if (existingProductIndex !== -1) {
        // Update quantity and total price for the existing product
        wishList[existingProductIndex].quantity += product.quantity;
        wishList[existingProductIndex].total += product.total;
    } else {
        // Add new product to the wish list
        wishList.push(product);
        authenticated = true
        increasecounter()

    }

    // Save the updated wish list back to localStorage
    localStorage.setItem("wishList", JSON.stringify(wishList));

    // Call custom notification instead of alert
    showPopupNotification(`${product.name} added to your Cart!`);
}

// Function to show a custom popup notification
function showPopupNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.textContent = message;

    // Add styles to the notification
    notification.style.position = 'fixed';
    notification.style.bottom = '-100px'; // Start off-screen
    notification.style.left = '50%';
    notification.style.transform = 'translateX(-50%)';
    notification.style.backgroundColor = '#044c48'; // Green background
    notification.style.color = 'white';
    notification.style.border = '2px solid #218838';
    notification.style.borderRadius = '15px'; // Rounded corners
    notification.style.padding = '10px 20px';
    notification.style.fontSize = '16px';
    notification.style.zIndex = '1050'; // Higher than modal's z-index
    notification.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.2)';
    notification.style.transition = 'bottom 0.5s ease, opacity 0.5s ease';
    notification.style.opacity = '0';

    // Append notification to the body
    document.body.appendChild(notification);

    // Slide in the notification and make it visible
    setTimeout(() => {
        notification.style.bottom = '20px';
        notification.style.opacity = '1';
    }, 100);

    // Hide the notification after 3 seconds
    setTimeout(() => {
        notification.style.bottom = '-100px';
        notification.style.opacity = '0';
        setTimeout(() => {
            // Remove notification from the DOM
            document.body.removeChild(notification);
        }, 500); // Allow time for transition to complete
    }, 3000);
}

// Example to view the wish list (for debugging purposes)
function viewWishList() {
    const wishList = JSON.parse(localStorage.getItem("wishList")) || [];
    console.log("Current Wish List:", wishList);
}




// 
function displayCartItems() {
    const wishList = JSON.parse(localStorage.getItem("wishList")) || [];
    const cartSection = document.querySelector('#cartSection');

    cartSection.innerHTML = '';

    if (wishList.length === 0) {
        cartSection.innerHTML = '<p>Your cart is empty!</p>';
        return;
    }

    wishList.forEach((item) => {
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.style.display = 'flex';
        cartItem.style.alignItems = 'center';
        cartItem.style.border = '1px solid #ddd';
        cartItem.style.borderRadius = '10px';
        cartItem.style.padding = '10px';
        cartItem.style.marginBottom = '10px';

        // Add product image
        const image = document.createElement('img');
        image.src = item.image; // Set image URL from localStorage
        image.alt = item.name;
        image.style.width = '80px';
        image.style.height = '80px';
        image.style.objectFit = 'cover';
        image.style.borderRadius = '10px';
        image.style.marginRight = '10px';

        // Add product details
        const details = document.createElement('div');
        details.innerHTML = `
            <h4>${item.name}</h4>
            <p>Price: $${item.price}</p>
            <p>Quantity: ${item.quantity}</p>
            <p>Total: $${item.total}</p>
        `;

        // Append image and details to cart item
        cartItem.appendChild(image);
        cartItem.appendChild(details);

        // Append cart item to the cart section
        cartSection.appendChild(cartItem);
    });
}

function increasecounter()
{
    if(authenticated == true)
    {
        var counterofitems = parseInt(localStorage.getItem('Counter')) || 0;
        ++counterofitems
       localStorage.setItem('Counter',counterofitems)
       document.getElementById('cartnumber').innerText = counterofitems
    }
   

}