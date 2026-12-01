const DELTA = 4; // градуси навколо епіцентру

// Вбудована карта OpenStreetMap з маркером епіцентру.
function LocationMap({ latitude, longitude, title }) {
  const bbox = [longitude - DELTA, latitude - DELTA, longitude + DELTA, latitude + DELTA].join(',');
  const src = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${latitude},${longitude}`;

  return (
    <iframe
      className="location-map"
      title={`Карта: ${title}`}
      src={src}
      loading="lazy"
      referrerPolicy="no-referrer"
    />
  );
}

export default LocationMap;
