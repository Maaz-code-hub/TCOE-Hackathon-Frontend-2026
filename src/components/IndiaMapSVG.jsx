import React from 'react';
import LeafletMap from './LeafletMap';

export default function IndiaMapSVG({ mapLayer = 'ALL', onSelectAsset }) {
  return <LeafletMap mapLayer={mapLayer} onSelectAsset={onSelectAsset} />;
}