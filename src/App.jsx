import {BrowserRouter, Routes, Route, Link} from 'react-router';
import {APIProvider} from '@vis.gl/react-google-maps';
import StreetViewEmbed from './pages/StreetViewEmbed';
// import StreetViewSimple from './pages/StreetViewSimple';
// import StreetViewEvents from './pages/StreetViewEvents';

function Home() {
  return (
    <div style={{padding: 20, fontFamily: 'Roboto, sans-serif'}}>
      <h1>Street View Demos</h1>
      <ul>
        <li><Link to="/embed">Street View panorama</Link></li>
        <li><Link to="/simple">Map and Street View side by side</Link></li>
        <li><Link to="/events">Street View events</Link></li>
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
          {/* <Route path="/simple" element={<StreetViewSimple />} />
          <Route path="/events" element={<StreetViewEvents />} /> */}
        </Routes>
      </BrowserRouter>
    </APIProvider>
  );
}