import React from 'react';
import { Routes, Route } from 'react-router-dom';
import WorldMap from './components/WorldMap';
import NumberPeaks from './components/NumberPeaks';
import BioJungle from './components/BioJungle';
import StorybookForest from './components/StorybookForest';
import LogicIsland from './components/LogicIsland';

function App() {
  return (
    <div className="w-full h-screen">
      <Routes>
        <Route path="/" element={<WorldMap />} />
        <Route path="/number-peaks" element={<NumberPeaks />} />
        <Route path="/bio-jungle" element={<BioJungle />} />
        <Route path="/storybook-forest" element={<StorybookForest />} />
        <Route path="/logic-island" element={<LogicIsland />} />
      </Routes>
    </div>
  );
}

export default App;
