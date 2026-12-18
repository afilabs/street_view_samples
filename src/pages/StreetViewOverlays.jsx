import {useEffect, useState} from 'react';
import {
  Map,
  Marker,
  MapControl,
  ControlPosition,
  useMap
} from '@vis.gl/react-google-maps';

// Set the location of Prado cafe in the Fairview neighborhood of Vancouver
const PRADO_FAIRVIEW = {lat: 49.269327, lng: -123.1408539};

const PLACES = [
  {title: 'Cafe', position: {lat: 49.269481, lng: -123.141008}, icon: '/cafe_icon_large.svg'},
];

function StreetViewToggle() {
  const map = useMap();
  const [panorama, setPanorama] = useState(null);

  useEffect(() => {
    if (!map) return;

    // Get the map's default panorama and set up some defaults.
    // Note that we don't yet set it visible.
    const pano = map.getStreetView();
    pano.setPosition(PRADO_FAIRVIEW);
    pano.setPov({heading: 315.15, pitch: 0});
    setPanorama(pano);
  }, [map]);

  const toggleStreetView = () => {
    if (!panorama) return;
    panorama.setVisible(!panorama.getVisible());
  };

  return (
    <MapControl position={ControlPosition.TOP_LEFT}>
      <button onClick={toggleStreetView} style={buttonStyle}>
        Toggle Street View
      </button>
    </MapControl>
  );
}

const buttonStyle = {
  height: 40,
  padding: '0 17px',
  margin: 10,
  border: 'none',
  background: 'white',
  cursor: 'pointer',
  borderRadius: 2,
  boxShadow: '0 1px 4px -1px rgba(0, 0, 0, 0.3)',
  fontFamily: 'Roboto, Arial, sans-serif',
  fontSize: 18,
  color: 'rgb(86, 86, 86)'
};

export default function StreetViewOverlays() {
  return (
    <Map
      mapId="DEMO_MAP_ID"
      defaultCenter={PRADO_FAIRVIEW}
      defaultZoom={18}
      style={{width: '100vw', height: '100vh'}}
    >
      {PLACES.map(place => (
        <Marker
          key={place.title}
          position={place.position}
          title={place.title}
          icon={place.icon}
        />
      ))}
      <StreetViewToggle />
    </Map>
  );
}