import { StockTickerGrid } from '../../components/stocks/StockTickerGrid';

export function StocksPage() {
  return (
    <div className="relative min-h-[calc(100vh-5rem)] overflow-hidden bg-[#0A0A0C] text-white">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.65) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.65) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
          maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 82%)',
          WebkitMaskImage: 'radial-gradient(ellipse at center, black 30%, transparent 82%)',
        }}
      />

      <div className="pointer-events-none absolute -left-36 top-20 h-[460px] w-[460px] rounded-full bg-[#E87A24]/[0.12] blur-[150px]" />
      <div className="pointer-events-none absolute -right-32 bottom-10 h-[480px] w-[480px] rounded-full bg-[#E87A24]/[0.1] blur-[170px]" />

      <section className="relative z-10 mx-auto max-w-7xl px-4 pb-20 pt-10 sm:px-6 sm:pt-14">
        <StockTickerGrid
          title="Indian Stock Monitor"
          subtitle="Live NSE equity price tracker powered by Twelve Data API with paginated fetching and 60-second backend caching."
        />
      </section>
    </div>
  );
}

export default StocksPage;
