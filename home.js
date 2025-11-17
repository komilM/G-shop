const datas = [
    { img: "https://files.ox-sys.com/cache/original/image/9a/d6/a1/9ad6a121a8df672c4eccccc427652dbc0d2758fa48da0a35ea1230b8be171cc6.jpg", name: "Gigabyte AORUS GeForce RTX™ 5090", price: "42 827 400 UZS" },
    { img: "https://files.ox-sys.com/cache/800x_/image/25/cc/7e/25cc7e7e45b5cd1649676584eb2491dbd7dd001b6fddb5ca0b57b6a2a0645381.jpg", name: "Gigabyte GeForce RTX™ 5070 EAGLE OC ICE", price: "9 072 000 UZS" },
    { img: "https://files.ox-sys.com/cache/800x_/image/4f/9d/41/4f9d4171f2e3c45684fb2bf1709fa3ada7021af4383f337bb98dbd87cdafe6b1.jpg", name: "Gigabyte GeForce RTX™ 5070 EAGLE OC SFF", price: "9 072 000 UZS" },
    { img: "https://files.ox-sys.com/cache/800x_/image/a7/5c/fc/a75cfceea7abef79cf81f716207c11c8bcd96bda002f9a07a75cdac12166e82b.jpg", name: "Gigabyte GeForce RTX™ 5070 GAMING OC", price: "8 946 000 UZS" },
    { img: "https://files.ox-sys.com/cache/800x_/image/4f/9d/41/4f9d4171f2e3c45684fb2bf1709fa3ada7021af4383f337bb98dbd87cdafe6b1.jpg", name: "Gigabyte GeForce RTX™ 5080 AERO OC SFF", price: "9 072 000 UZS" },
    { img: "https://files.ox-sys.com/cache/800x_/image/a7/5c/fc/a75cfceea7abef79cf81f716207c11c8bcd96bda002f9a07a75cdac12166e82b.jpg", name: "Gigabyte GeForce RTX™ 5080 GAMING OC", price: "8 946 000 UZS" },
    { img: "https://files.ox-sys.com/cache/800x_/image/a7/5c/fc/a75cfceea7abef79cf81f716207c11c8bcd96bda002f9a07a75cdac12166e82b.jpg", name: "Gigabyte GeForce RTX™ 5080 GAMING OC32gb", price: "8 946 000 UZS" },
    { img: "https://files.ox-sys.com/cache/800x_/image/a7/5c/fc/a75cfceea7abef79cf81f716207c11c8bcd96bda002f9a07a75cdac12166e82b.jpg", name: "Gigabyte GeForce RTX™ 5080 GAMING OC32gb", price: "8 946 000 UZS" },
    { img: "https://files.ox-sys.com/cache/800x_/image/a7/5c/fc/a75cfceea7abef79cf81f716207c11c8bcd96bda002f9a07a75cdac12166e82b.jpg", name: "Gigabyte GeForce RTX™ 5080 GAMING OC32gb", price: "8 946 000 UZS" },
    { img: "https://files.ox-sys.com/cache/800x_/image/a7/5c/fc/a75cfceea7abef79cf81f716207c11c8bcd96bda002f9a07a75cdac12166e82b.jpg", name: "Gigabyte GeForce RTX™ 5080 GAMING OC32gb", price: "8 946 000 UZS" },
    { img: "https://files.ox-sys.com/cache/800x_/image/a7/5c/fc/a75cfceea7abef79cf81f716207c11c8bcd96bda002f9a07a75cdac12166e82b.jpg", name: "Gigabyte GeForce RTX™ 5080 GAMING OC32gb", price: "8 946 000 UZS" },
    { img: "https://files.ox-sys.com/cache/800x_/image/a7/5c/fc/a75cfceea7abef79cf81f716207c11c8bcd96bda002f9a07a75cdac12166e82b.jpg", name: "Gigabyte GeForce RTX™ 5080 GAMING OC32gb", price: "8 946 000 UZS" },
    { img: "https://files.ox-sys.com/cache/800x_/image/a7/5c/fc/a75cfceea7abef79cf81f716207c11c8bcd96bda002f9a07a75cdac12166e82b.jpg", name: "Gigabyte GeForce RTX™ 5080 GAMING OC32gb", price: "8 946 000 UZS" },
    { img: "https://files.ox-sys.com/cache/800x_/image/a7/5c/fc/a75cfceea7abef79cf81f716207c11c8bcd96bda002f9a07a75cdac12166e82b.jpg", name: "Gigabyte GeForce RTX™ 5080 GAMING OC32gb", price: "8 946 000 UZS" },
    { img: "https://files.ox-sys.com/cache/800x_/image/a7/5c/fc/a75cfceea7abef79cf81f716207c11c8bcd96bda002f9a07a75cdac12166e82b.jpg", name: "Gigabyte GeForce RTX™ 5080 GAMING OC32gb", price: "8 946 000 UZS" }
];


const data = [
    { img: "https://files.ox-sys.com/cache/800x_/image/98/94/2a/98942aa77732f98b257a1a61dcac25c27d9b6e68b5fca56cf70e2e39ac58ad4b.jpg", name: "Gigabyte AORUS GeForce RTX™ 5090", price: "42 827 400 UZS" },
    { img: "https://files.ox-sys.com/cache/800x_/image/65/3d/da/653ddaffc495f34545ac23c3ff42cf482fa1aac0c8fcab051bafc66e877d3d22.jpg", name: "Gigabyte GeForce RTX™ 5070 EAGLE OC ICE", price: "9 072 000 UZS" },
    { img: "https://files.ox-sys.com/cache/800x_/image/65/3d/da/653ddaffc495f34545ac23c3ff42cf482fa1aac0c8fcab051bafc66e877d3d22.jpg", name: "Gigabyte GeForce RTX™ 5070 EAGLE OC SFF", price: "9 072 000 UZS" },
    { img: "https://files.ox-sys.com/cache/800x_/image/65/3d/da/653ddaffc495f34545ac23c3ff42cf482fa1aac0c8fcab051bafc66e877d3d22.jpg", name: "Gigabyte GeForce RTX™ 5070 GAMING OC", price: "8 946 000 UZS" },
    { img: "https://files.ox-sys.com/cache/800x_/image/65/3d/da/653ddaffc495f34545ac23c3ff42cf482fa1aac0c8fcab051bafc66e877d3d22.jpg", name: "Gigabyte GeForce RTX™ 5080 AERO OC SFF", price: "9 072 000 UZS" },
    { img: "https://files.ox-sys.com/cache/800x_/image/65/3d/da/653ddaffc495f34545ac23c3ff42cf482fa1aac0c8fcab051bafc66e877d3d22.jpg", name: "Gigabyte GeForce RTX™ 5080 GAMING OC", price: "8 946 000 UZS" },
    { img: "https://files.ox-sys.com/cache/800x_/image/65/3d/da/653ddaffc495f34545ac23c3ff42cf482fa1aac0c8fcab051bafc66e877d3d22.jpg", name: "Gigabyte GeForce RTX™ 5080 GAMING OC32gb", price: "8 946 000 UZS" },
    { img: "https://files.ox-sys.com/cache/800x_/image/98/94/2a/98942aa77732f98b257a1a61dcac25c27d9b6e68b5fca56cf70e2e39ac58ad4b.jpg", name: "Gigabyte GeForce RTX™ 5080 GAMING OC32gb", price: "8 946 000 UZS" },
    { img: "https://files.ox-sys.com/cache/800x_/image/65/3d/da/653ddaffc495f34545ac23c3ff42cf482fa1aac0c8fcab051bafc66e877d3d22.jpg", name: "Gigabyte GeForce RTX™ 5080 GAMING OC32gb", price: "8 946 000 UZS" },
    { img: "https://files.ox-sys.com/cache/800x_/image/98/94/2a/98942aa77732f98b257a1a61dcac25c27d9b6e68b5fca56cf70e2e39ac58ad4b.jpg", name: "Gigabyte GeForce RTX™ 5080 GAMING OC32gb", price: "8 946 000 UZS" },
    { img: "https://files.ox-sys.com/cache/800x_/image/65/3d/da/653ddaffc495f34545ac23c3ff42cf482fa1aac0c8fcab051bafc66e877d3d22.jpg", name: "Gigabyte GeForce RTX™ 5080 GAMING OC32gb", price: "8 946 000 UZS" },
    { img: "https://files.ox-sys.com/cache/800x_/image/98/94/2a/98942aa77732f98b257a1a61dcac25c27d9b6e68b5fca56cf70e2e39ac58ad4b.jpg", name: "Gigabyte GeForce RTX™ 5080 GAMING OC32gb", price: "8 946 000 UZS" },
    { img: "https://files.ox-sys.com/cache/800x_/image/98/94/2a/98942aa77732f98b257a1a61dcac25c27d9b6e68b5fca56cf70e2e39ac58ad4b.jpg", name: "Gigabyte GeForce RTX™ 5080 GAMING OC32gb", price: "8 946 000 UZS" },
    { img: "https://files.ox-sys.com/cache/800x_/image/65/3d/da/653ddaffc495f34545ac23c3ff42cf482fa1aac0c8fcab051bafc66e877d3d22.jpg", name: "Gigabyte GeForce RTX™ 5080 GAMING OC32gb", price: "8 946 000 UZS" },
    { img: "https://files.ox-sys.com/cache/800x_/image/65/3d/da/653ddaffc495f34545ac23c3ff42cf482fa1aac0c8fcab051bafc66e877d3d22.jpg", name: "Gigabyte GeForce RTX™ 5080 GAMING OC32gb", price: "8 946 000 UZS" }
];

datas.forEach((item) => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
    <img src="${item.img}" alt="">
    <h1>${item.name}</h1>
    <p>${item.price}</p>
    <button>В корзину</button>
    `

    document.querySelector('.items').appendChild(card);
})


data.forEach((item) => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
    <img src="${item.img}" alt="">
    <h1>${item.name}</h1>
    <p>${item.price}</p>
    <button class="addBtn">В корзину</button>
    `

    document.querySelector('.items2').appendChild(card);


    card.querySelector(".addBtn").addEventListener("click", function () {

        const product = {
            img: item.img,
            name: item.name,
            price: item.price
        };

        fetch("https://691aa6a32d8d7855756f9fbf.mockapi./products", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(product)
        })
            .then(res => res.json())
            .then(data => {
                alert("Товар добавлен в корзину!");
                console.log("Yuborildi:", data);
            })
            .catch(err => console.error("Xatolik:", err));
    });

})


let lightBtn = document.querySelector(".light");
let darkBtn = document.querySelector(".dark");

let nav = document.querySelector("nav");


darkBtn.addEventListener("click", function () {
    document.body.style.backgroundColor = "#252323";
    document.body.style.color = "white";
})


lightBtn.addEventListener("click", function () {
    document.body.style.color = "black";
    document.body.style.backgroundColor = "white";
    document.body.nav.style.backgroundColor = "white";
})