import React from 'react';
import { Navbar } from '../components/Navbar';
import { ControlRail } from '../components/ControlRail';
import { InteractiveCanvas } from '../components/InteractiveCanvas';
import { TelemetryRail } from '../components/TelemetryRail';
import { useCleaner } from '../hooks/useCleaner';

export const DashboardPage: React.FC = () => {
  const {
    healthy,
    loading,
    error,
    result,
    setResult,
    history,
    metrics,
    submitImage,
    runDemoSample,
  } = useCleaner();

  return (
    <div className="min-h-screen flex flex-col bg-[#0b0c0e]">
      <Navbar healthy={healthy} metrics={metrics} />
      <main className="flex-1 flex flex-col lg:flex-row min-h-[calc(100vh-3.5rem)]">
        <ControlRail
          loading={loading}
          onSubmit={submitImage}
          onRunDemo={runDemoSample}
        />
        <InteractiveCanvas
          result={result}
          error={error}
          loading={loading}
          onQuickDemo={() =>
            runDemoSample({
              mode: 'compare_both',
              enhanceContrast: true,
              claheClip: 2.0,
              sharpenAmount: 0.35,
              binarize: false,
            })
          }
        />
        <TelemetryRail
          result={result}
          history={history}
          metrics={metrics}
          onSelectHistory={setResult}
        />
      </main>
    </div>
  );
};
