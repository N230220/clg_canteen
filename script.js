const canteenname="RGUKT Canteen";
const gstrate=0.05;
const discountrate=0.10;
let cart=[]
let toasttimer;
const fooditems=[
    {  id:"fried-rice",name:"Veg Fried Rice",price:80},
    {  id:"biryani",name:"Chicken Biryani",price:120},
    {  id:"dosa",name:"Masala Dosa",price:60},
    {  id:"Sandwich",name:"Veg Sandwich",price:50},
    {  id:"Juice",name:"Fresh Juice",price:40}
];
function byId(id) {
    return
document.getElementById(id);
}
function showToast(message) {
    const toast=byId("toast");
    toast.textContent=message;
    toast.classList.add("show");
    clearTimeout(toasttimer);
    toasttimer=setTimeout(()=>toast.classList.remove("show"),2600);
}
const money=(amount)=>'Rs.${amount.toFixed(2)}';
byId("variabledemo").addEventListener("click",explorevariables);
byId("scopedemo").addEventListener("click",explorescope);
function explorevariables() {
    var oldstyle="var can be reassigned";
    let quantity=2;
    const itemprice=80;
    quantity=3;
    const result=[
        'var example:${oldstyle}',
        'let eample:quantity=${quantity}',
        'const example:itemprice=Rs.${itemprice}',
        'canteen:${canteenname}',
        'GST rate:${gstrate*100}%'
    ];
    byId("variableoutput").textContent=result.join("\n");
    console.log("variables:",{oldstyle,quantity,itemprice,canteenname,gstrate});
}
function explorescope() {
    const globalmessage='Global scope can access ${canteenname}';
    function functionscopeexample() {
        var functionmessage="This var belongs to functionscopeexample";
        return functionmessage;
    }
    let blockmessage="Outer block value";
    if(true) {
        let temporarydiscount=10;
        const temporarygst=5;
        blockmessage='Inside block:discount ${temporarydiscount}% and gst ${temporarygst}%';
    }
    function lexicalouter() {
        const outervalue="Lexical scope lets inner functions read this";
        function lexicalinner() {
            return outervalue;
        }
        return lexicalinner();
    }
    const result=[globalmessage,functionscopeexample(),blockmessage,lexicalouter()];
    byId("variableoutput").textContent=result.join("\n");
    console.log("Scope examples:",result);
}
function calculatetotal(price,quantity) {
    return price*quantity;
}
const calculategst=function(amount) {
    return amount*gstrate;
};
const calculatediscount=(amount)=>amount*discountrate;
function runfunctiondemo(type) {
  const output = byId("functionOutput");
  if (type === "declaration") {
    output.textContent = 'Function declaration:\ncalculatetotal(100, 2) = ${calculatetotal(100, 2)}';
  } 
  else if (type === "expression") {
    output.textContent = 'Function expression:\ncalculategst(500) = ${money(calculategst(500))}';
  } 
  else if (type === "arrow") {
    output.textContent = 'Arrow function:\ncalculatediscount(500) = ${money(calculatediscount(500))}';
  } 
  else if (type === "anonymous") {
    const callback = function() {
      output.textContent = "Anonymous function:\nThe callback ran after the button was clicked.";
    };
  callback();
  } 
  else if (type === "iife") {
    const message = (function() {
      return "IIFE:\nThe function executed immediately when it was created.";
    })();
    output.textContent = message;
  }
  console.log("Function demo:", type);
}
document.querySelectorAll("[data-function]").forEach((button) => {
  button.addEventListener("click", function() {
    runfunctiondemo(button.dataset.function);
  });
});
const mousetarget = byId("mousetarget");
mousetarget.addEventListener("click", function() {
  byId("mouseoutput").textContent = "click event: the button was clicked.";
  byId("eventoutput").textContent = "Mouse event detected: click";
});
mousetarget.addEventListener("dblclick", function() {
  byId("mouseoutput").textContent = "dblclick event: the button was double-clicked.";
  byId("eventoutput").textContent = "Mouse event detected: dblclick";
});
mousetarget.addEventListener("mouseover", function() {
  mousetarget.style.backgroundColor = "#e89a55";
  byId("mouseoutput").textContent = "mouseover event: pointer entered the button.";
});
mousetarget.addEventListener("mouseout", function() {
  mousetarget.style.backgroundColor = "";
  byId("mouseoutput").textContent = "mouseout event: pointer left the button.";
});
byId("keyboardinput").addEventListener("keydown", function(event) {
  byId("keyboardoutput").textContent = 'keydown event: "${event.key}" was pressed.';
  byId("eventoutput").textContent = 'Keyboard keydown: ${event.key}';
});

byId("keyboardinput").addEventListener("keyup", function(event) {
  byId("keyboardoutput").textContent = 'keyup event: "${event.key}" was released.';
  byId("eventoutput").textContent = 'Keyboard keyup: ${event.key}';
});
const eventnameinput = byId("eventname");

eventnameinput.addEventListener("focus", function() {
  byId("formeventoutput").textContent = "focus event: the input field is active.";
});

eventnameinput.addEventListener("input", function() {
  byId("formeventoutput").textContent = 'input event: current value is "${eventnameinput.value}".';
});

eventnameinput.addEventListener("blur", function() {
  byId("formeventoutput").textContent = 'blur event: you left the field. Value: "${eventnameinput.value}".';
});
function listenerMessage() {
  byId("triggerOutput").textContent = "addEventListener(): the listener button was clicked.";
}

const listenerButton = byId("listenerButton");

listenerButton.addEventListener("click", listenerMessage);

byId("removeListener").addEventListener("click", function() {
  listenerButton.removeEventListener("click", listenerMessage);
  byId("triggerOutput").textContent = "removeEventListener(): the click listener has been removed.";
});
function inlineEventDemo() {
  byId("triggerOutput").textContent = "Inline event handling: the HTML onclick attribute called inlineEventDemo().";
}
byId("domPropertyButton").onclick = function() {
  byId("triggerOutput").textContent = "DOM event property: the onclick property ran this function.";
};
byId("autoAddButton").addEventListener("click", function() {
  document.querySelector('.add-button[data-id="juice"]').click();
  byId("triggerOutput").textContent = "click(): JavaScript automatically clicked Add to Cart for Fresh Juice.";
});
byId("cartItems").addEventListener("cartUpdated", function(event) {
  byId("triggerOutput").textContent = 'Custom event received: ${event.detail.message}';
});
byId("customEventButton").addEventListener("click", function() {
  const cartEvent = new CustomEvent("cartUpdated", {
    detail: { message: "The cartUpdated event was dispatched successfully." }
  });

  byId("cartItems").dispatchEvent(cartEvent);
});
byId("alertButton").addEventListener("click", function() {
  alert("Welcome to the Campus Canteen JavaScript lab!");
  byId("popupOutput").textContent = "Alert box was displayed.";
});

byId("confirmButton").addEventListener("click", function() {
  const answer = confirm("Do you want to continue with this demonstration?");
  byId("popupOutput").textContent = answer ? "confirm() returned true: OK was selected." : "confirm() returned false: Cancel was selected.";
});

byId("promptButton").addEventListener("click", function() {
  const customerName = prompt("Please enter your name:");

  byId("popupOutput").textContent = customerName === null
    ? "The prompt was cancelled."
    : 'Welcome, ${customerName.trim() || "Student"}! Your name was collected using prompt().';
});
function addToCart(itemId) {
  const selectedFood = fooditems.find((food) => food.id === itemId);

  if (!selectedFood) return;

  const existingItem = cart.find((item) => item.id === itemId);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ ...selectedFood, quantity: 1 });
  }

  renderCart();
  showToast('${selectedFood.name} added to your cart.');
}
function changeQuantity(itemId, change) {
  const item = cart.find((food) => food.id === itemId);

  if (!item) return;

  item.quantity += change;

  if (item.quantity <= 0) {
    cart = cart.filter((food) => food.id !== itemId);
  }

  renderCart();
}
function removeFromCart(itemId) {
  cart = cart.filter((item) => item.id !== itemId);
  renderCart();
}
function renderCart() {
  const cartItems = byId("cartItems");

  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const discount = calculatediscount(subtotal);

  const taxableAmount = subtotal - discount;

  const gst = calculategst(taxableAmount);

  const grandTotal = taxableAmount + gst;

  byId("cartCount").textContent = itemCount;
  byId("navCartCount").textContent = itemCount;
  byId("subtotal").textContent = money(subtotal);
  byId("discount").textContent = `−${money(discount)}`;
  byId("gst").textContent = money(gst);
  byId("grandTotal").textContent = money(grandTotal);

  if (cart.length === 0) {
    cartItems.innerHTML = '<div class="empty-cart"><span>🛍</span><h3>Your cart is empty</h3><p>Add a delicious item from the menu.</p></div>';
  } else {
    cartItems.innerHTML = cart.map((item) => `
      <div class="cart-row">
        <div><span class="cart-item-name">${item.name}</span><span class="cart-item-price">${money(item.price)} each</span></div>
        <div class="quantity-control">
          <button type="button" data-action="decrease" data-id="${item.id}" aria-label="Decrease ${item.name} quantity">−</button>
          <span>${item.quantity}</span>
          <button type="button" data-action="increase" data-id="${item.id}" aria-label="Increase ${item.name} quantity">+</button>
        </div>
        <div class="cart-subtotal">${money(item.price * item.quantity)}<button class="remove-item" type="button" data-action="remove" data-id="${item.id}">Remove</button></div>
      </div>`).join("");
  }

  cartItems.dispatchEvent(new CustomEvent("cartUpdated", {
    detail: { message: 'Cart now contains ${itemCount} item(s).' }
  }));
}
document.querySelectorAll(".add-button").forEach((button) => {
  button.addEventListener("click", function() {
    addToCart(button.dataset.id);
  });
});
byId("cartItems").addEventListener("click", function(event) {
  const actionButton = event.target.closest("button[data-action]");

  if (!actionButton) return;

  const itemId = actionButton.dataset.id;
  const action = actionButton.dataset.action;

  if (action === "increase") changeQuantity(itemId, 1);
  if (action === "decrease") changeQuantity(itemId, -1);
  if (action === "remove") removeFromCart(itemId);
});
byId("foodSearch").addEventListener("input", function(event) {
  const searchText = event.target.value.toLowerCase().trim();

  document.querySelectorAll(".food-card").forEach((card) => {
    const foodName = card.dataset.name.toLowerCase();
    card.hidden = !foodName.includes(searchText);
  });
});
byId("clearCart").addEventListener("click", function() {
  cart = [];
  renderCart();
  showToast("Your cart has been cleared.");
});
byId("placeOrder").addEventListener("click", function() {
  if (cart.length === 0) {
    alert("Your cart is empty. Please add an item first.");
    return;
  }

  const confirmed = confirm("Do you want to place this order?");

  if (!confirmed) {
    showToast("Order cancelled.");
    return;
  }

  const customerName = prompt("Please enter your name to complete the order:");

  if (customerName === null || customerName.trim() === "") {
    showToast("Order not completed. Please enter your name.");
    return;
  }

  const orderTotal = byId("grandTotal").textContent;

  alert('Thank you, ${customerName.trim()}! Your order of ${orderTotal} has been placed successfully.');

  showToast('Order placed successfully. Thank you, ${customerName.trim()}!');

  cart = [];
  renderCart();
});
byId("menuToggle").addEventListener("click", function() {
  const nav = byId("mainNav");

  const isOpen = nav.classList.toggle("open");

  byId("menuToggle").setAttribute("aria-expanded", String(isOpen));
});
document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", function() {
    document.querySelectorAll(".nav-link").forEach((navLink) => navLink.classList.remove("active"));

    link.classList.add("active");

    byId("mainNav").classList.remove("open");

    byId("menuToggle").setAttribute("aria-expanded", "false");
  });
});
document.addEventListener("DOMContentLoaded", function() {
  console.log('${canteenname} application initialized.');
  renderCart();
});

window.addEventListener("resize", function() {
  console.log('Window resized: ${window.innerWidth}px wide.');
});
(function initializeCanteen() {
  byId("year").textContent = new Date().getFullYear();

  console.log("IIFE: Campus Canteen initialized.");
})();
