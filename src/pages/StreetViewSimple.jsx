import {useEffect, useRef} from 'react';
import {Map, useMap, useMapsLibrary} from '@vis.gl/react-google-maps';

function Panorama({mapId}) {
  const panoRef = useRef(null);
  const streetViewLib = useMapsLibrary('streetView');
  const map = useMap(mapId);

  useEffect(() => {
    if (!streetViewLib || !map || !panoRef.current) return;

    const panorama = new streetViewLib.StreetViewPanorama(panoRef.current, {
      position: map.getCenter(),
      pov: {heading: 34, pitch: 10}
    });
    map.setStreetView(panorama);

    return () => {
      map.setStreetView(null);
      google.maps.event.clearInstanceListeners(panorama);
    };
  }, [streetViewLib, map]);

  return <div ref={panoRef} style={{flex: 1, height: '100%'}} />;
}

export default function StreetViewSimple() {
  return (
    <div style={{display: 'flex', width: '100vw', height: '100vh'}}>
      <Map
        id="simple-map"
        mapId="DEMO_MAP_ID"
        defaultCenter={{lat: 49.2747337, lng: -123.2520566}}
        defaultZoom={14}
        pov={{heading: 21.21, pitch: 0}}
        style={{flex: 1, height: '100%'}}
      />
      <Panorama mapId="simple-map" />
    </div>
  );
}