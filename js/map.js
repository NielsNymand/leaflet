var map = L.map('map').setView([55.700943,12.55767], 17);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
	attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
}).addTo(map);

var marker = L.marker([55.700943,12.55767]).addTo(map)
		.bindPopup('My office location at NBB')
		.openPopup();	