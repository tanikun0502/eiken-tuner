import { google } from '@ai-sdk/google';
import { generateObject } from 'ai';
import { z } from 'zod';

// Schema for the response
const RewriteSchema = z.object({
    rewrittenText: z.string().describe('The rewritten text at the specified CEFR level.'),
    vocabularyPoints: z.array(z.object({
        original: z.string().describe('The difficult word from original text'),
        simplified: z.string().describe('The simplified alternative used in rewrite'),
        meaning: z.string().describe('Japanese meaning'),
        level: z.string().describe('Original difficulty level (e.g. Eiken 1)'),
    })).describe('List of key vocabulary changes/simplifications'),
    explanation: z.string().describe('Brief Japanese explanation of key changes made (syntax, structure, etc)'),
});

export async function POST(req: Request) {
    try {
        const { text, level, image } = await req.json();

        if ((!text && !image) || !level) {
            return new Response('Missing text/image or level', { status: 400 });
        }

        // Map Eiken Grade to CEFR Level
        const levelMap: Record<string, string> = {
            '3': 'A1',
            'Pre-2': 'A2',
            '2': 'B1',
            'Pre-1': 'B2',
            '1': 'C1',
        };

        const cefrLevel = levelMap[level] || 'B1'; // Default to B1 if unknown

        const systemPrompt = `あなたはプロの英語教師です。入力された【テキスト】または【画像内の英文】を、指定された【CEFRレベル: ${cefrLevel}】の語彙と文法制限に合わせてリライトしてください。

# ルール
1. 画像が提供された場合は、まず画像内の英文を読み取ってください（OCR）。その後、その英文をリライトしてください。
2. 内容（Meaning）は維持し、難易度（Complexity）のみを変更すること。
3. 指定されたCEFRレベルで一般的に使われる単語を使用すること（例: ${cefrLevel}ならOxford 3000の${cefrLevel}レベル単語などを優先）。
4. 以下のJSONフォーマットで返してください:
{
  "rewrittenText": "リライト後の英文",
  "vocabularyPoints": [
    {
      "original": "難しい単語",
      "simplified": "言い換えた簡単な表現",
      "meaning": "日本語の意味",
      "level": "元のレベル（例：英検1級）"
    }
  ],
  "explanation": "リライトのポイント（例：一文が長かったので2つに分け、関係代名詞を避けました）"
}`;

        const content: any[] = [];
        if (text) content.push({ type: 'text', text: `Original Text:\n${text}` });
        if (image) content.push({ type: 'image', image: image });

        const result = await generateObject({
            model: google('gemini-2.5-flash'),
            schema: RewriteSchema,
            system: systemPrompt,
            messages: [
                {
                    role: 'user',
                    content: content,
                },
            ],
        });

        return Response.json(result.object);
    } catch (error) {
        console.error('Error in rewrite API:', error);
        return new Response('Internal Server Error', { status: 500 });
    }
}
