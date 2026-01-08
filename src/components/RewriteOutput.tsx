'use client';

import { BookOpen, Copy, Check, Lightbulb } from 'lucide-react';
import { useState } from 'react';

interface VocabularyPoint {
    original: string;
    simplified: string;
    meaning: string;
    level: string;
}

interface RewriteOutputProps {
    rewrittenText: string;
    vocabularyPoints: VocabularyPoint[];
    explanation: string;
    isLoading: boolean;
    onCopy?: () => void;
}

export function RewriteOutput({ rewrittenText, vocabularyPoints, explanation, isLoading }: RewriteOutputProps) {
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(rewrittenText);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    if (isLoading) {
        return <LoadingSkeleton />;
    }

    if (!rewrittenText) {
        return (
            <div className="w-full h-full flex flex-col items-center justify-center p-12 text-gray-400 bg-gray-50 rounded-2xl border border-dashed border-gray-300">
                <BookOpen className="w-12 h-12 mb-4 opacity-50" />
                <p className="text-center font-medium">
                    左側のフォームから<br />文章を入力して変換してください
                </p>
            </div>
        );
    }

    return (
        <div className="w-full h-full flex flex-col gap-6 p-6 bg-white rounded-2xl shadow-sm border border-gray-100">
            <div className="flex items-center justify-between border-b border-gray-100 pb-4">
                <h2 className="font-bold text-gray-800 flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-blue-500" />
                    変換結果
                </h2>
                <button
                    onClick={handleCopy}
                    className="text-sm text-gray-500 hover:text-blue-600 flex items-center gap-1.5 transition-colors px-3 py-1.5 rounded-lg hover:bg-gray-100"
                >
                    {copied ? (
                        <>
                            <Check className="w-4 h-4" />
                            <span>コピー完了</span>
                        </>
                    ) : (
                        <>
                            <Copy className="w-4 h-4" />
                            <span>コピーする</span>
                        </>
                    )}
                </button>
            </div>

            <div className="flex-1 space-y-8 overflow-y-auto">
                {/* Rewritten Text */}
                <div className="prose prose-blue max-w-none text-gray-700 leading-relaxed font-medium">
                    {rewrittenText.split('\n').map((line, i) => (
                        <p key={i} className="mb-4 last:mb-0">{line}</p>
                    ))}
                </div>

                {/* Learning Insights Section */}
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">

                    {/* Explanation Card */}
                    {explanation && (
                        <div className="bg-blue-50/80 border border-blue-100 rounded-xl p-5 shadow-sm">
                            <div className="flex items-start gap-3">
                                <div className="p-2 bg-white rounded-lg shadow-sm text-yellow-500">
                                    <Lightbulb className="w-5 h-5 fill-yellow-500" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-blue-900 text-sm mb-1">AIのリライトのコツ</h3>
                                    <p className="text-sm text-blue-800 leading-relaxed">{explanation}</p>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Vocabulary Points */}
                    {vocabularyPoints.length > 0 && (
                        <div>
                            <h3 className="text-sm font-bold text-slate-700 mb-3 flex items-center gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                                ステップアップ単語
                            </h3>
                            <div className="grid gap-3 sm:grid-cols-2">
                                {vocabularyPoints.map((v, i) => (
                                    <div key={i} className="bg-gray-50 rounded-xl p-4 border border-gray-100 hover:border-gray-200 transition-colors">
                                        <div className="flex items-baseline justify-between mb-1">
                                            <span className="font-bold text-slate-800">{v.original}</span>
                                            <span className="text-xs px-2 py-0.5 bg-gray-200 text-gray-600 rounded-full font-medium">{v.level}</span>
                                        </div>
                                        <div className="flex items-center gap-2 text-sm text-slate-500 mb-2">
                                            <span>⬇️</span>
                                            <span className="font-medium text-slate-700">{v.simplified}</span>
                                        </div>
                                        <p className="text-xs text-slate-500 border-t border-gray-200 pt-2 mt-2">{v.meaning}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

function LoadingSkeleton() {
    return (
        <div className="w-full h-full flex flex-col gap-6 p-6 bg-white rounded-2xl shadow-sm border border-gray-100 animate-pulse">
            <div className="h-8 bg-gray-200 rounded-lg w-1/3 mb-4" />
            <div className="space-y-3">
                <div className="h-4 bg-gray-100 rounded w-full" />
                <div className="h-4 bg-gray-100 rounded w-5/6" />
                <div className="h-4 bg-gray-100 rounded w-full" />
                <div className="h-4 bg-gray-100 rounded w-4/5" />
            </div>

            {/* Explanation Skeleton */}
            <div className="mt-8 bg-blue-50/50 p-5 rounded-xl border border-blue-50 space-y-3">
                <div className="flex gap-3">
                    <div className="w-10 h-10 bg-white rounded-lg" />
                    <div className="flex-1 space-y-2">
                        <div className="h-4 bg-blue-100 rounded w-1/4" />
                        <div className="h-3 bg-blue-100 rounded w-full" />
                        <div className="h-3 bg-blue-100 rounded w-5/6" />
                    </div>
                </div>
            </div>

            {/* Vocab Skeleton */}
            <div className="grid gap-3 sm:grid-cols-2 mt-4">
                {[1, 2].map((i) => (
                    <div key={i} className="bg-gray-50 h-24 rounded-xl" />
                ))}
            </div>
        </div>
    );
}
