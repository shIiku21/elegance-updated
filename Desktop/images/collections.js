const collections = {
    elegant: {
        title: "Women's Occasionwear",
        description: "Thoughtfully chosen women's occasionwear for celebrations, evenings out, and any day you feel like dressing up.",
        products: [
            { name: "The Sienna Dress", category: "New season", description: "A fluid midi dress with a softly defined waist.", price: "$148", image: "photo-1539109136881-3be0616acf4b" },
            { name: "Linen Tailored Set", category: "Bestseller", description: "A relaxed women's blazer and trouser pairing.", price: "$220", image: "photo-1529139574466-a303027c1d8b" },
            { name: "The Sunday Blouse", category: "Everyday classic", description: "A lightweight cotton blouse with subtle gathers.", price: "$96", image: "photo-1551163943-3f6a855d1153" },
            { name: "Soft Structure Coat", category: "New season", description: "A timeless women's coat in brushed wool blend.", price: "$265", image: "photo-1515886657613-9f3515b0c78f" },
            { name: "The Evening Edit", category: "Limited edit", description: "An easy women's dress with a little occasion.", price: "$175", image: "photo-1566174053879-31528523f8ae" },
            { name: "The Willow Wrap Dress", category: "Finishing touch", description: "A graceful wrap silhouette in a soft drape.", price: "$158", image: "photo-1483985988355-763728e1935b" }
        ]
    },
    street: {
        title: "Women's Streetwear",
        description: "Confident women's streetwear and everyday statement pieces, made to move through the city in your own way.",
        products: [
            { name: "The Everyday Trench", category: "New season", description: "A roomy women's trench for changing weather.", price: "$198", image: "photo-1529139574466-a303027c1d8b" },
            { name: "Studio Overshirt", category: "Bestseller", description: "A clean-cut women's overshirt in substantial cotton.", price: "$112", image: "photo-1483985988355-763728e1935b" },
            { name: "Easy Cargo Trouser", category: "Everyday classic", description: "A relaxed women's fit with thoughtful utility details.", price: "$118", image: "photo-1515886657613-9f3515b0c78f" },
            { name: "Weekend Knit", category: "New season", description: "A soft women's knit with an easy dropped shoulder.", price: "$132", image: "photo-1551163943-3f6a855d1153" },
            { name: "Utility Midi Skirt", category: "Bestseller", description: "A versatile midi skirt with practical pocket details.", price: "$98", image: "photo-1539109136881-3be0616acf4b" },
            { name: "The Denim Jacket", category: "Finishing touch", description: "An easy, softly structured layer for everyday wear.", price: "$128", image: "photo-1539109136881-3be0616acf4b" }
        ]
    },
    casual: {
        title: "Everyday Essentials",
        description: "Women's everyday clothing for the in-between moments: soft essentials and easy favorites, without compromising on feeling good.",
        products: [
            { name: "Sunday Cotton Shirt", category: "Bestseller", description: "The just-right women's shirt in breathable cotton.", price: "$78", image: "photo-1483985988355-763728e1935b" },
            { name: "Everyday Knit", category: "New season", description: "A soft women's knit for comfortable, all-year layering.", price: "$104", image: "photo-1566174053879-31528523f8ae" },
            { name: "The Easy Jean", category: "Everyday classic", description: "A women's mid-rise straight leg with a relaxed feel.", price: "$110", image: "photo-1529139574466-a303027c1d8b" },
            { name: "Relaxed Weekend Set", category: "New season", description: "A comfortable women's matching set for slow mornings.", price: "$138", image: "photo-1539109136881-3be0616acf4b" },
            { name: "The Soft Tee", category: "Bestseller", description: "A substantial women's cotton tee with a clean neckline.", price: "$42", image: "photo-1483985988355-763728e1935b" },
            { name: "Soft Pleated Skirt", category: "Finishing touch", description: "An easy midi skirt that pairs with your everyday favorites.", price: "$84", image: "photo-1551163943-3f6a855d1153" }
        ]
    }
};

const categoryKey = new URLSearchParams(window.location.search).get("category");
const collection = collections[categoryKey];
const grid = document.getElementById("product-grid");

if (!collection) {
    document.title = "Collection not found — Élégance";
    document.getElementById("collection-hero").hidden = true;
    const message = document.createElement("section");
    message.className = "collection-not-found";
    message.innerHTML = '<div><h1>We couldn’t find that collection.</h1><p>Choose a collection to explore our current pieces.</p><a href="index.html#collections">Back to all collections</a></div>';
    grid.parentElement.replaceWith(message);
} else {
    document.title = `${collection.title} — Élégance`;
    document.getElementById("collection-title").textContent = collection.title;
    document.getElementById("collection-category").textContent = collection.title.toUpperCase();
    document.getElementById("collection-description").textContent = collection.description;

    collection.products.forEach((product) => {
        const card = document.createElement("article");
        card.className = "product-card";

        const imageWrap = document.createElement("div");
        imageWrap.className = "product-image";
        const image = document.createElement("img");
        image.src = `https://images.unsplash.com/${product.image}?auto=format&fit=crop&w=900&q=85`;
        image.alt = `Woman modeling ${product.name}`;
        image.loading = "lazy";
        const category = document.createElement("span");
        category.className = "product-category";
        category.textContent = product.category;
        imageWrap.append(image, category);

        const details = document.createElement("div");
        details.className = "product-details";
        const copy = document.createElement("div");
        const name = document.createElement("h2");
        name.textContent = product.name;
        const description = document.createElement("p");
        description.textContent = product.description;
        copy.append(name, description);
        const price = document.createElement("span");
        price.className = "product-price";
        price.textContent = product.price;
        details.append(copy, price);

        const order = document.createElement("a");
        order.className = "product-buy";
        order.href = "tel:+12125550148";
        order.setAttribute("aria-label", `Call to order ${product.name} for ${product.price}`);
        order.innerHTML = "<span>Call to order</span><span aria-hidden=\"true\">↗</span>";

        card.append(imageWrap, details, order);
        grid.append(card);
    });
}
