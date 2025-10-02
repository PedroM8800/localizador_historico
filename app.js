const statusEl = document.getElementById("status");
const places = document.getElementById("places")

//capturando a geolocalização

if ("geolocation" in navigator){
    navigator.geolocation.getCurrentPosition(async (pos) => {
        const{latitude, longitude} = pos.coords;
        statusEl.textContent = `Localização encontrada: ${latitude}, ${longitude}`;

        // Buscando locais próximos ao usuário
        const url = `https://en.wikpedia.org/w/api.php?origin=*&action=query&list=geosearch&scoord=${latitude}|${longitude}&gsradius=1000&gslimit=5&format=json`;
        
        const res = await fetch(url);
        const data = await res.json();

        places.innerHTML = data.query.geosearch
            .map(
                (p) =>
                    <li><strong>${p.title}</strong> - ${Math.round(p.dist)}m de distância</li>
            )
            .join("");
    });
} else {
    statusEl.textContent = "Geolocalização não suportada :(";
}









