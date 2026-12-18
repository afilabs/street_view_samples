import {BrowserRouter, Routes, Route, Link} from 'react-router';
import {APIProvider} from '@vis.gl/react-google-maps';
import StreetViewEmbed from './pages/StreetViewEmbed';
import StreetViewSimple from './pages/StreetViewSimple';
import StreetViewOverlays from './pages/StreetViewOverlays';

function Home() {
  return (
    <div style={{padding: 20, fontFamily: 'Roboto, sans-serif'}}>
      <h1>Street View Demos</h1>
      <ul>
        <li><Link to="/embed">Street View panorama</Link></li>
        <li><Link to="/simple">Map and Street View side by side</Link></li>
        <li><Link to="/overlays">Street View overlays</Link></li>
      </ul>
    </div>
  );
}

export default function App() {
  return (
    <APIProvider apiKey={import.meta.env.VITE_GOOGLE_MAPS_API_KEY}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/embed" element={<StreetViewEmbed />} />
          <Route path="/simple" element={<StreetViewSimple />} />
          <Route path="/overlays" element={<StreetViewOverlays />} />
        </Routes>
      </BrowserRouter>
    </APIProvider>
  );
}