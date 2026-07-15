import React from 'react';
import {
  BollingerBands,
  Candlesticks,
  Chart,
  Panel,
  SMA,
  Stochastic,
  VolumeBars,
  exampleData,
} from 'react-candlesticks';
import 'react-candlesticks/style.css';
import './App.css';

export default function App() {
  return (
    <div style={{ width: '100vw', height: '100vh' }}>
      <Chart
        granularity="d1"
        data={exampleData}
        theme="dark"
        scaleSmoothing
      >
        <Panel heightRatio={3}>
          <Candlesticks/>
          <SMA period={20} />
          <BollingerBands />
        </Panel>
        <Panel>
          <VolumeBars />
        </Panel>
        <Panel>
          <Stochastic />
        </Panel>
      </Chart>
    </div>
  );
}
