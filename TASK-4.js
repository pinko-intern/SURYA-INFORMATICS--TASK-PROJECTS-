let coffees = [
    {
        id:1,
        name:"Espresso",
        price:120,
        stock:10
    },
    {
        id:2,
        name:"Latte",
        price:180,
        stock:8
    },
    {
        id:3,
        name:"Cappuccino",
        price:150,
        stock:12
    }
];

let revenue = 0;

displayCoffees();

function displayCoffees(){

    let coffeeList = document.getElementById("coffeeList");

    coffeeList.innerHTML = "";

    coffees.forEach(coffee => {

        coffeeList.innerHTML += `
        <div class="coffee-card">
            <div>
                <h3>${coffee.name}</h3>
                <p>Price: ₹${coffee.price}</p>
                <p>Stock: ${coffee.stock}</p>
            </div>

            <button onclick="buyCoffee(${coffee.id})">
                Buy Coffee
            </button>
        </div>
        `;
    });
}

function buyCoffee(id){

    let coffee = coffees.find(c => c.id === id);

    if(coffee.stock <= 0){
        alert("Out of Stock!");
        return;
    }

    coffee.stock--;

    revenue += coffee.price;

    document.getElementById("revenue").innerText = revenue;

    let bill = document.getElementById("bill");

    bill.innerHTML += `
        <p>
            ${coffee.name}
            - ₹${coffee.price}
        </p>
    `;

    displayCoffees();
}

function addCoffee(){

    let name =
    document.getElementById("coffeeName").value;

    let price =
    document.getElementById("coffeePrice").value;

    let stock =
    document.getElementById("coffeeStock").value;

    if(name === "" || price === "" || stock === ""){
        alert("Fill all fields");
        return;
    }

    coffees.push({
        id: coffees.length + 1,
        name: name,
        price: Number(price),
        stock: Number(stock)
    });

    displayCoffees();

    document.getElementById("coffeeName").value="";
    document.getElementById("coffeePrice").value="";
    document.getElementById("coffeeStock").value="";
}