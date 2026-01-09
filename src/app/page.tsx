'use client';

import { useState } from 'react';
import { RewriteInput } from '@/components/RewriteInput';
import { RewriteOutput } from '@/components/RewriteOutput';

interface RewriteResult {
  rewrittenText: string;
  vocabularyPoints: {
    original: string;
    simplified: string;
    meaning: string;
    level: string;
  }[];
  explanation: string;
}

export default function Home() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<RewriteResult | null>(null);

  const handleRewrite = async (text: string, level: string, image?: string) => {
    setIsLoading(true);
    setResult(null);

    try {
      const response = await fetch('/api/rewrite', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, level, image }),
      });

      if (!response.ok) throw new Error('Failed to rewrite text');

      const data = await response.json();
      setResult(data);
    } catch (error) {
      console.error(error);
      alert('エラーが発生しました。もう一度お試しください。');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-50 py-8 px-4 md:py-12">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="text-center space-y-2">
          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
            Eiken Tuner
            <span className="text-blue-600">.</span>
          </h1>
          <p className="text-slate-500 font-medium">
            あなたの英語レベルに合わせて、文章を最適な難易度に調整します
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          <div className="h-full">
            <RewriteInput onRewrite={handleRewrite} isLoading={isLoading} />
          </div>
          <div className="h-full min-h-[500px]">
            <RewriteOutput
              rewrittenText={result?.rewrittenText ?? ''}
              vocabularyPoints={result?.vocabularyPoints ?? []}
              explanation={result?.explanation ?? ''}
              isLoading={isLoading}
            />
          </div>
        </div>
      </div>
    </main>
  );
}
