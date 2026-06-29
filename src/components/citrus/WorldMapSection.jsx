import { useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import SectionHeading from "./SectionHeading";
import { MapPin, X } from "lucide-react";

const countries = [
  { name: "India", lat: 22.5, lng: 78.9, production: "3.7M tonnes/year", varieties: "Kagzi Nimbu, Gondhoraj", dish: "Dal Tadka with Lemon", fact: "India is the world's largest producer of lemons and limes combined." },
  { name: "Mexico", lat: 23.6, lng: -102, production: "2.9M tonnes/year", varieties: "Mexican Lime, Persian Lime", dish: "Guacamole & Margarita", fact: "Mexico produces more limes than any other country — key to its cuisine." },
  { name: "Brazil", lat: -14, lng: -51, production: "1.5M tonnes/year", varieties: "Tahiti Lime, Galego", dish: "Caipirinha Cocktail", fact: "Brazilians call limes 'limão' and use them in nearly every meal and drink." },
  { name: "Spain", lat: 40, lng: -3.7, production: "1.1M tonnes/year", varieties: "Eureka, Verna", dish: "Paella with Lemon Wedges", fact: "Murcia is the lemon capital of Europe, supplying 20% of the continent." },
  { name: "Italy", lat: 42, lng: 13, production: "0.5M tonnes/year", varieties: "Amalfi, Sfusato", dish: "Limoncello Liqueur", fact: "Amalfi Coast lemons are a protected PGI product — some weigh over 1 kg." },
  { name: "Turkey", lat: 39, lng: 35, production: "1.1M tonnes/year", varieties: "Interdonato, Lamas", dish: "Lemon-Dressed Lentil Soup", fact: "Turkey's Mersin province alone grows more lemons than many entire countries." },
];

function makeIcon(active) {
  return L.divIcon({
    className: "citrus-pin",
    html: `<div style="position:relative;width:26px;height:26px;">
      <div style="position:absolute;inset:-8px;border-radius:9999px;background:rgba(164,235,48,0.25);${active ? "animation:pinpulse 2s ease-in-out infinite;" : ""}"></div>
      <div style="position:absolute;inset:0;border-radius:9999px;background:linear-gradient(135deg,#A4EB30,#F9E219);border:2px solid #fff;box-shadow:0 2px 8px rgba(0,0,0,0.4);"></div>
    </div>`,
    iconSize: [26, 26],
    iconAnchor: [13, 13],
  });
}

export default function WorldMapSection() {
  const [selected, setSelected] = useState(null);

  return (
    <section id="worldmap" className="section-padding relative overflow-hidden bg-deep-green">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          title="The Citrus Silk Road"
          subtitle="From ancient trade routes to modern farms — discover where the world's finest citrus grows."
          light
        />

        <div className="relative rounded-3xl overflow-hidden border border-lime/20 shadow-2xl shadow-lime/10">
          <MapContainer
            center={[25, 20]}
            zoom={2}
            minZoom={2}
            maxZoom={6}
            scrollWheelZoom={false}
            style={{ height: "520px", width: "100%", background: "#0a1f06" }}
            worldCopyJump
          >
            <TileLayer
              url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
              attribution='&copy; OpenStreetMap &copy; CARTO'
            />
            {countries.map((c) => (
              <Marker
                key={c.name}
                position={[c.lat, c.lng]}
                icon={makeIcon(selected?.name === c.name)}
                eventHandlers={{ click: () => setSelected(c) }}
              >
                <Popup>
                  <div style={{ fontFamily: "Inter, sans-serif" }}>
                    <strong style={{ fontSize: "15px" }}>{c.name}</strong>
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>

        {/* Country selector chips */}
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          {countries.map((c) => (
            <button
              key={c.name}
              onClick={() => setSelected(c)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                selected?.name === c.name
                  ? "bg-gradient-citrus text-deep-green"
                  : "bg-white/5 text-white/70 border border-white/10 hover:bg-white/10 hover:text-white"
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>

        {/* Detail panel */}
        {selected && (
          <div className="mt-6 max-w-lg mx-auto rounded-2xl bg-white/[0.06] backdrop-blur-xl border border-lime/20 p-6 shadow-xl">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-lime" />
                <h3 className="text-xl font-heading font-bold text-white">{selected.name}</h3>
              </div>
              <button onClick={() => setSelected(null)} className="p-1 rounded-full hover:bg-white/10 transition-colors">
                <X className="w-4 h-4 text-white/70" />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm mb-4">
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-lime mb-1">Production</div>
                <div className="text-white/90">{selected.production}</div>
              </div>
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-lemon mb-1">Varieties</div>
                <div className="text-white/90">{selected.varieties}</div>
              </div>
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-zest-orange mb-1">Famous Dish</div>
                <div className="text-white/90">{selected.dish}</div>
              </div>
            </div>
            <p className="text-white/80 italic border-t border-white/10 pt-4">{selected.fact}</p>
          </div>
        )}
      </div>

      <style>{`@keyframes pinpulse{0%,100%{transform:scale(1);opacity:0.5}50%{transform:scale(1.6);opacity:0.2}}
        .leaflet-popup-content-wrapper{background:#0F2D0B;color:#fff;border:1px solid rgba(164,235,48,0.3);border-radius:12px;box-shadow:0 8px 24px rgba(0,0,0,0.5);}
        .leaflet-popup-tip{background:#0F2D0B;}
        .leaflet-container{font-family:inherit;}
        .leaflet-control-attribution{background:rgba(15,45,11,0.6);color:rgba(255,255,255,0.5);}
        .leaflet-control-attribution a{color:rgba(164,235,48,0.7);}`}</style>
    </section>
  );
}