var gt = 0;

// Function to format numbers with commas and two decimal places
function formatNumber(num) {
    return new Intl.NumberFormat('en-US', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }).format(num);
}

function fetchitems() {
    var parent = document.getElementById('parentcart');
    var grandtotal = document.getElementById('grandtotal');
    var subtotal = document.getElementsByClassName('subtotaltext');
    
    var result = JSON.parse(localStorage.getItem('wishList')) || [];

    parent.innerHTML = '';  

    gt = 0; 
    
    for (var i = 0; i < result.length; i++) {
        var tr = document.createElement('tr');
        var thfornumbers = document.createElement('th');
        var thforquantity = document.createElement('input');
        var tdforimage = document.createElement('td');
        var tdforname = document.createElement('td');
        var img = document.createElement('img');
        var tdforprice = document.createElement('td');
        var tdforbutton = document.createElement('td');
        var buttonfordelete = document.createElement('button');

        thfornumbers.innerText = i + 1;
        thforquantity.type = "text";
        thforquantity.value = result[i].quantity;
        thforquantity.style.width = "20%";
        thforquantity.style.margin = "10px";
        
       
        thforquantity.addEventListener('keyup', (function(index) {
            return function(event) {
                updatecartbill(event, index);
            };
        })(i));

        img.src = result[i].image;
        img.height = 50;
        img.style.borderRadius = "50%";
        img.style.border = "2px solid green";
        tdforname.innerText = result[i].name;


        tdforprice.innerText = formatNumber(result[i].price * result[i].quantity);
        
        gt += result[i].price * result[i].quantity;

        buttonfordelete.className = "btn btn-danger";
        buttonfordelete.innerText = "Delete";
        buttonfordelete.style.float = "right";
        
        buttonfordelete.addEventListener('click', (function(index) {
            return function() {
                deleteItem(index); 
            };
        })(i));

        tdforbutton.append(buttonfordelete);
        tdforimage.append(img);

        tr.append(thfornumbers);
        tr.append(tdforimage);
        tr.append(tdforname);
        tr.append(thforquantity);
        tr.append(tdforprice);
        tr.append(tdforbutton);

        parent.append(tr);
    }
    
    // Update the grand total with formatting
    grandtotal.innerText = "Total Amount = " + formatNumber(gt) + " PKR ";
    subtotal[0].innerText = formatNumber(gt) + " PKR / =";
    subtotal[1].innerText = formatNumber(gt) + " PKR / =";
    showcounter();
}

function updatecartbill(event, index) {
    var result = JSON.parse(localStorage.getItem('wishList')) || [];
    var newQuantity = parseInt(event.target.value);  
    
    if (isNaN(newQuantity) || newQuantity <= 0) {
        newQuantity = 1;  
        event.target.value = 1;  
    }

    
    result[index].quantity = newQuantity;

    
    var itemPrice = result[index].price * newQuantity;

    
    var priceCell = event.target.closest('tr').querySelector('td:nth-child(5)');  // Get the 5th <td> in the row

    if (priceCell) {
        priceCell.innerText = formatNumber(itemPrice); 
    } else {
        console.error("Price cell not found for item at index " + index);
    }

   
    gt = 0;
    for (var i = 0; i < result.length; i++) {
        gt += result[i].price * result[i].quantity;
    }

    
    document.getElementsByClassName('subtotaltext')[0].innerText = formatNumber(gt) + " PKR / =";
    document.getElementsByClassName('subtotaltext')[1].innerText = formatNumber(gt) + " PKR / =";
    document.getElementById('grandtotal').innerText = "Total Amount = " + formatNumber(gt) + " PKR ";

  
    localStorage.setItem('wishList', JSON.stringify(result));
}


function deleteItem(index) {
    var result = JSON.parse(localStorage.getItem('wishList')) || [];
    
    result.splice(index, 1);

    localStorage.setItem('wishList', JSON.stringify(result));

    var prevcount = localStorage.getItem('Counter');
    --prevcount;
    localStorage.setItem('Counter', prevcount);
    fetchitems(); 
}

function showcounter() {
    var count = localStorage.getItem('Counter');
    document.getElementById('cartnumber').innerText = count;
}
