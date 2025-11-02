let products = [
  ["Lenovo IdeaPad 5 Laptop", 799.99, "Ultrabook with AMD Ryzen 5 and 15.6\" display", 2023],
  ["Samsung Galaxy S24 Smartphone", 999.99, "Flagship phone with AMOLED display and triple camera", 2024],
  ["Sony WH-1000XM5 Headphones", 349.99, "Wireless noise-canceling headphones", 2023],
  ["LG OLED C3 TV", 1299.00, "55-inch 4K OLED smart TV", 2024],
  ["PlayStation 5 Console", 499.99, "Next-generation gaming console from Sony", 2020],
  ["Apple iPad Air Tablet", 599.00, "Slim tablet with M1 chip and Retina display", 2022],
  ["Garmin Venu 3 Smartwatch", 399.99, "Fitness smartwatch with GPS and heart rate monitor", 2023],
  ["Xiaomi Band 8 Fitness Tracker", 49.99, "Affordable activity tracker with AMOLED screen", 2023],
  ["Canon EOS R6 Camera", 2299.00, "Mirrorless camera with 20-MP sensor", 2021],
  ["Logitech G502 HERO Gaming Mouse", 89.99, "Wired mouse with adjustable DPI and RGB lighting", 2022]
];

while (true) {
  let action = prompt("(ADD, DELETE, SHOW, SORTPRICE, SORTYEAR, EXIT): ");

  if (action === "ADD") {
    let name = prompt("Enter product name:");
    let price = parseFloat(prompt("Enter price:"));
    let year = parseInt(prompt("Enter Year:"));
    products.push([name, price, year]);
    alert(name + " successfully added :)");

  } else if (action === "DELETE") {
    let name = prompt("Enter product:");
    products = products.filter(item => item[0] !== name);
    alert(name + " deleted!");

  } else if (action === "SHOW") {
      alert(products.map((item, i) => `${i + 1}. ${item[0]} - $${item[1]} (${item[2]})`).join("\n"));

  } else if (action === "SORTPRICE") {
     products.sort((a, b) => a[1] - b[1]);
    alert(products.map((item, i) => `${i + 1}. ${item[0]} - $${item[1]} (${item[2]})`).join("\n"));

  } else if (action === "SORTYEAR") {
    products.sort((a, b) => a[3] - b[3]);
  alert(products.map((item, i) => `${i + 1}. ${item[0]} - $${item[1]} (${item[3]})`).join("\n"));
  } 
  else if (action === "EXIT") {
    break;

  } else {
    alert("ERROR !");
  }
}