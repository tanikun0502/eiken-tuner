'use client';

import { useState } from 'react';
import { Loader2, Wand2 } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

interface RewriteInputProps {
    onRewrite: (text: string, level: string) => Promise<void>;
    isLoading: boolean;
}

const levels = [
    { id: '3', label: '英検3級', detail: '基礎 (A1)' },
    { id: 'Pre-2', label: '英検準2級', detail: '初級 (A2)' },
    { id: '2', label: '英検2級', detail: '中級 (B1)' },
    { id: 'Pre-1', label: '英検準1級', detail: '中上級 (B2)' },
    { id: '1', label: '英検1級', detail: '上級 (C1)' },
];

export function RewriteInput({ onRewrite, isLoading }: RewriteInputProps) {
    const [text, setText] = useState('');
    const [selectedLevel, setSelectedLevel] = useState('2');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!text.trim()) return;
        onRewrite(text, selectedLevel);
    };

    return (
        <form onSubmit={handleSubmit} className="w-full h-full flex flex-col gap-6 p-6 bg-white rounded-2xl shadow-sm border border-gray-100">
            <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-gray-700">原文を入力</label>
                <textarea
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="英語の文章をここに貼り付けてください..."
                    className="w-full h-48 md:h-64 p-4 rounded-xl border border-gray-200 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-gray-800 placeholder-gray-400"
                    disabled={isLoading}
                />
            </div>

            <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-gray-700">目標レベルを選択</label>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
                    {levels.map((level) => (
                        <button
                            key={level.id}
                            type="button"
                            onClick={() => setSelectedLevel(level.id)}
                            disabled={isLoading}
                            className={twMerge(
                                "flex flex-col items-center justify-center p-3 rounded-xl border text-sm transition-all",
                                selectedLevel === level.id
                                    ? "border-blue-500 bg-blue-50 text-blue-700 font-medium ring-2 ring-blue-500 ring-offset-1"
                                    : "border-gray-200 hover:border-blue-200 hover:bg-gray-50 text-gray-600"
                            )}
                        >
                            <span className="font-bold">{level.label}</span>
                            <span className="text-xs opacity-70">{level.detail}</span>
                        </button>
                    ))}
                </div>
            </div>

            <button
                type="submit"
                disabled={isLoading || !text.trim()}
                className="mt-auto w-full py-4 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white rounded-xl font-bold text-lg shadow-lg shadow-blue-200 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
                {isLoading ? (
                    <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        <span>AIが調整中...</span>
                    </>
                ) : (
                    <>
                        <Wand2 className="w-5 h-5" />
                        <span>レベル変換する</span>
                    </>
                )}
            </button>
        </form>
    );
}
