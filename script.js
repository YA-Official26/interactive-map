const map = L.map("map").setView([18.1, 121.55], 9);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: "&copy; OpenStreetMap contributors"
}).addTo(map);

const sites = [
  { name: "Cape Engaño Lighthouse", lat: 18.5799, lng: 122.1377, img: "https://lh3.googleusercontent.com/grass-cs/AL4_8Wi8Y4W5EWX_zVV7gj2mUcWNa8faexZ83Tv-ehQInH_bLuHaBORR7pLHWzJjjhlYQQvNmZskbY76Bh776SsAAv9QzXvxCRowDcjWMLmE9BrMbMB-ocq-dYMz58p19e2ukyDGj-qp=w408-h544-k-no",
    desc: "A Spanish-era lighthouse on a hilltop, with views of the Dos Hermanas Islands and a scenic walk up." },
  { name: "Callao Cave", lat: 17.7033, lng: 121.8238, img: "https://lh3.googleusercontent.com/grass-cs/AL4_8WikYwddKcRSoIZtk98NYwvFVEC5OOeXecqMYE-vnOZiCCWZ--fwKJIvL2E0JvmNCExjpMekaDQyQzNdvDtEWaVjPFzNbTTfkUhg_sbwRfccv8CBG6_y6M-ouoGhTUQmhaXIZLc6AIO1llRO=w408-h307-k-no",
    desc: "Known for its massive limestone chambers and rock formations." },
  { name: "Portabaga Falls Park and Resort", lat: 18.5473, lng: 121.0076, img: "https://lh3.googleusercontent.com/grass-cs/AL4_8WiktA_3pMy0BB4aNotHvfbK2Xjx4Z6ZKgHgZCW8YT5FwBgu1X0V8R7Tp88k2AE7hv7D-TwlFZsCYA8py5aO-wY5WttZUWU1qkLq1ajeKy-NokJmVZnjbXLsgK4PVXRVW3OPuX5D=w408-h306-k-no",
    desc: "A waterfall park in Santa Praxedes with cool catch pools for swimming." },
  { name: "Baggao Bluewater Falls and Cave", lat: 18.0211, lng: 121.9983, img: "https://lh3.googleusercontent.com/grass-cs/AL4_8WgMhO59Myr05txccG-lB58l_qsH6GrRNjpNrd10suulP4S0095a3PulkX9IcJKZ6vQzHQaGhWZ2OO4XtmO6vwn4V-x0kjeE9ht3wUgGj0Eec8QxOG5Q_njWldiNONT3nkLQyhg=w408-h408-k-no",
    desc: "A blue lagoon, cascading waterfalls and a small cave tucked inside the falls." },
  { name: "Iguig Calvary Hills", lat: 17.7520, lng: 121.7365, img: "https://lh3.googleusercontent.com/grass-cs/AL4_8Wgd35-OodaAPN6Y6DRBDKK9yW9J9QaqDJ3OZzUKNyF-cx2f7SU1KWu9RMJytsH6bKbBM95FHXH7GM-RRBrzNUpdWz8hFKHWXRalnSabSxKiETYH4I1BqcMqwnGGi_MgtD2P67s=w408-h408-k-no",
    desc: "A hilltop pilgrimage site overlooking Iguig." }
];

const card = document.getElementById("info_card");

function mapsLink(name) {
  return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(name + " Cagayan");
}

function showCard(site) {
  document.getElementById("card_img").src = site.img;
  document.getElementById("card_img").alt = site.name;
  document.getElementById("card_name").textContent = site.name;
  document.getElementById("card_desc").textContent = site.desc;
  document.getElementById("card_link").href = mapsLink(site.name);
  card.classList.remove("hidden");
}

function addMarker(site) {
  const marker = L.marker([site.lat, site.lng]).addTo(map);
  marker.on("click", function () {
    showCard(site);
    map.flyTo([site.lat, site.lng], 12);
  });
}

document.getElementById("card_close").addEventListener("click", function () {
  card.classList.add("hidden");
});

sites.forEach(addMarker);
