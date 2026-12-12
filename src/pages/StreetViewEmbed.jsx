import {useEffect, useRef} from 'react';
import {useMapsLibrary} from '@vis.gl/react-google-maps';

function StreetViewPanorama({position, pov, zoom}) {
  const streetViewRef = useRef(null);
  const streetViewLib = useMapsLibrary('streetView');

  useEffect(() => {
    if (!streetViewLib || !streetViewRef.current) return;

    const panorama = new streetViewLib.StreetViewPanorama(
      streetViewRef.current,
      {position, pov, zoom}
    );

    return () => {
      google.maps.event.clearInstanceListeners(panorama);
    };
  }, [streetViewLib]);

  return <div ref={streetViewRef} style={{width: '100vw', height: '100vh'}} />;
}

export default function StreetViewEmbed() {
  return (
    <StreetViewPanorama
      position={{lat: 49.2283035, lng: -123.1821772}}
      pov={{heading: 265.35, pitch: 0}}
      zoom={1}
    />
  );
}