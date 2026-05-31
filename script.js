let cart = [];

const music = document.getElementById("themeMusic");

/* MUSIC TOGGLE */

function toggleMusic(){

  if(music.paused){
    music.play();
  }else{
    music.pause();
  }

}

/* HOVER SOUND */

function playHoverSound(){

  const hover = new Audio("assets/sounds/hover.mp3");

  hover.volume = 0.2;

  hover.play();

}

/* ADD TO CART */

function addToCart(product, price, soundFile){

  const existing = cart.find(item => item.name === product);

  if(existing){

    existing.quantity++;

  }else{

    cart.push({
      name:product,
      price:price,
      quantity:1
    });

  }

  updateCart();

  /* CATEGORY SOUND */

  const clickSound = new Audio(soundFile);

  clickSound.play();

}

/* UPDATE CART */

function updateCart(){

  const cartList = document.getElementById("cartList");

  const totalPrice = document.getElementById("totalPrice");

  cartList.innerHTML = "";

  let total = 0;

  cart.forEach((item,index)=>{

    total += item.price * item.quantity;

    const li = document.createElement("li");

    li.innerHTML = `
      ${item.name}
      x${item.quantity}
      - $${item.price * item.quantity}

      <button onclick="removeItem(${index})">
        ❌
      </button>
    `;

    cartList.appendChild(li);

  });

  totalPrice.innerText = `$${total}`;

}

/* REMOVE ITEM */

function removeItem(index){

  cart.splice(index,1);

  updateCart();

}

/* PAYSTACK */

function checkout(){

  alert("Redirecting to Paystack...");

  window.location.href = "https://paystack.com";

}