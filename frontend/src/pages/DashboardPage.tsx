import React from 'react';
import { Navbar } from '../components/Navbar';
import { MetricsOverview } from '../components/MetricsOverview';
import { UploadPanel } from '../components/UploadPanel';
import { BeforeAfterViewer } from '../components/BeforeAfterViewer';
import { useCleaner } from '../hooks/useCleaner';

export const DashboardPage: React.FC = () => {
  const { healthy, loading, error, result, submitImage } = useCleaner();

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar healthy={healthy} />
      <main className="max-w-6xl w-full mx-auto p-6 space-y-6 flex-1">
        <MetricsOverview />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <UploadPanel loading={loading} onSubmit={submitImage} />
          <BeforeAfterViewer result={result} error={error} />
        </div>
      </main>
    </div>
  );
};
