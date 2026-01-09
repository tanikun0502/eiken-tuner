'use client';

import { useState, useRef } from 'react';
import { Loader2, Wand2, Camera, Image as ImageIcon, X } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

interface RewriteInputProps {
    onRewrite: (text: string, level: string, image?: string) => Promise<void>;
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
    const [image, setImage] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!text.trim() && !image) return;
        onRewrite(text, selectedLevel, image || undefined);
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setImage(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const clearImage = () => {
        setImage(null);
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    return (
        <form onSubmit={handleSubmit} className="w-full h-full flex flex-col gap-6 p-6 bg-white rounded-2xl shadow-sm border border-gray-100">
            <div className="flex flex-col gap-2 flex-1">
                <label className="text-sm font-semibold text-gray-700 flex justify-between items-center">
                    <span>原文を入力 (または写真を撮影)</span>
                    <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="text-blue-600 text-sm flex items-center gap-1 hover:underline"
                        disabled={isLoading}
                    >
                        <Camera className="w-4 h-4" />
                        <span>写真を撮る/選択</span>
                    </button>
                </label>

                <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    accept="image/*"
                    capture="environment"
                    className="hidden"
                />

                {image ? (
                    <div className="relative w-full h-48 md:h-64 rounded-xl border border-gray-200 overflow-hidden group bg-gray-50 flex items-center justify-center">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={image} alt="Selected" className="max-h-full max-w-full object-contain" />
                        <button
                            type="button"
                            onClick={clearImage}
                            className="absolute top-2 right-2 p-1.5 bg-black/50 text-white rounded-full hover:bg-black/70 transition-colors"
                        >
                            <X className="w-4 h-4" />
                        </button>
                    </div>
                ) : (
                    <textarea
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        placeholder="英語の文章を貼り付けるか、上のカメラボタンから写真を撮影してください..."
                        className="w-full h-48 md:h-64 p-4 rounded-xl border border-gray-200 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-gray-800 placeholder-gray-400"
                        disabled={isLoading}
                    />
                )}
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
                disabled={isLoading || (!text.trim() && !image)}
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
