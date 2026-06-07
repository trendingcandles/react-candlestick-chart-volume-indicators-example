# Build a React Candlestick Chart with Volume and Indicators

An interactive financial chart built with
[`react-candlesticks`](https://www.npmjs.com/package/react-candlesticks),
React, TypeScript, and Vite.

The demo includes:

- Candlestick price data
- SMA and Bollinger Bands overlays
- A synchronized volume panel
- A Stochastic oscillator panel
- Dark theme, crosshair, zoom, and pan interactions

## Run locally

```bash
npm install
npm run dev
```

## Chart composition

The chart is assembled from React components:

```tsx
<Chart data={exampleData} granularity="d1" theme="dark">
  <Panel heightRatio={3}>
    <Candlesticks />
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
```

Replace `exampleData` with your own OHLCV data when integrating the chart
into an application.

## Links

- [react-candlesticks on npm](https://www.npmjs.com/package/react-candlesticks)
- [Documentation](https://docs.reactcandlesticks.com/docs/)
- [Library source](https://github.com/trendingcandles/react-candlesticks)
- [Project website](https://reactcandlesticks.com/)
