import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import "leaflet/dist/leaflet.css";
import MarkerClusterGroup from "react-leaflet-cluster";
import { Icon, divIcon, point } from "leaflet";
 // Adjust the path accordingly

const MapComponent = () => {

  const customIcon = new Icon({
    iconUrl: require("./icons/placeholder.png"),
    iconSize: [38, 38] // size of the icon
  });

  // custom cluster icon
  const createClusterCustomIcon = function (cluster) {
    return new divIcon({
      html: <span class="cluster-icon">${cluster.getChildCount()}</span>,
      className: "custom-marker-cluster",
      iconSize: point(33, 33, true)
    });
  };

  const markers = [
    {
        geocode: [20.000, 73.780],
        popUp: "Location1"
    },
    {
        geocode: [19.0760, 72.8777],
        popUp: "Location2"
    },
    {
        geocode: [18.5204, 73.8567],
        popUp: "Location3"
    },
  ];

  return (
    <MapContainer center={[19.9975, 73.7898]} zoom={13} >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      />
      <MarkerClusterGroup
        chunkedLoading
        iconCreateFunction={createClusterCustomIcon}
      >
        {markers.map((marker, index) => (
          <Marker key={index} position={marker.geocode} icon={customIcon}>
            {/* Use Popup component here */}
            <Popup>{marker.popUp}</Popup>
          </Marker>
        ))}
      </MarkerClusterGroup>
    </MapContainer>
  );
};

export default MapComponent;
