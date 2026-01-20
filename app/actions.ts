"use server";

import { prisma } from "@/lib/db";
import { geminiModel } from "@/lib/gemini";

export interface Question {
    sentences: string[];
    correctAnswer: number;
    explanation: string;
}

export interface GenerateQuestionsResult {
    success: boolean;
    questions?: Question[];
    error?: string;
}

export async function generateQuestions(count: number = 6): Promise<GenerateQuestionsResult> {
    // Validate count
    const questionCount = Math.min(10, Math.max(1, count));

    try {
        const prompt = `You are a professional English exam creator for YDS and YÖKDİL (Turkish Academic English Exams).

Generate exactly ${questionCount} unique "Irrelevant Sentence" questions. Each question consists of a paragraph with 5 sentences. Four sentences support a coherent main idea, while one sentence disrupts the logical flow and is unrelated to the main topic.

Requirements:
- Use academic-level English vocabulary appropriate for YDS/YÖKDİL exams
- Topics should include: science, technology, history, medicine, psychology, economics, art, or social sciences
- Each question must have exactly 5 sentences
- The irrelevant sentence should be subtle - it should seem plausible but actually disrupt the paragraph's coherence
- Vary which sentence is the irrelevant one across the questions
- IMPORTANT: Do NOT include any labels like (I), (II), I., II., etc. in the sentences. Just provide the raw sentence text without any numbering or labeling.

CRITICAL: Return ONLY a valid JSON array with no markdown formatting, no code blocks, no additional text. Just the raw JSON.

JSON Structure:
[
  {
    "sentences": ["First sentence without any label.", "Second sentence without any label.", "Third sentence without any label.", "Fourth sentence without any label.", "Fifth sentence without any label."],
    "correctAnswer": 3,
    "explanation": "Brief explanation of why the third sentence disrupts the flow and is irrelevant to the main idea."
  }
]

Generate the ${questionCount} questions now:`;

        const result = await geminiModel.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        // Clean the response text - remove any potential markdown formatting
        let cleanedText = text.trim();
        if (cleanedText.startsWith("```json")) {
            cleanedText = cleanedText.slice(7);
        }
        if (cleanedText.startsWith("```")) {
            cleanedText = cleanedText.slice(3);
        }
        if (cleanedText.endsWith("```")) {
            cleanedText = cleanedText.slice(0, -3);
        }
        cleanedText = cleanedText.trim();

        const questions: Question[] = JSON.parse(cleanedText);

        // Validate the response structure
        if (!Array.isArray(questions) || questions.length !== questionCount) {
            throw new Error(`Invalid response: Expected exactly ${questionCount} questions`);
        }

        for (const q of questions) {
            if (
                !Array.isArray(q.sentences) ||
                q.sentences.length !== 5 ||
                typeof q.correctAnswer !== "number" ||
                q.correctAnswer < 1 ||
                q.correctAnswer > 5 ||
                typeof q.explanation !== "string"
            ) {
                throw new Error("Invalid question format in response");
            }
        }

        return { success: true, questions };
    } catch (error) {
        console.error("Error generating questions:", error);
        return {
            success: false,
            error:
                error instanceof Error ? error.message : "Failed to generate questions",
        };
    }
}

export async function saveQuestion(question: Question): Promise<{
    success: boolean;
    id?: string;
    error?: string;
}> {
    try {
        const saved = await prisma.savedQuestion.create({
            data: {
                sentences: question.sentences,
                correctAnswer: question.correctAnswer,
                explanation: question.explanation,
            },
        });
        return { success: true, id: saved.id };
    } catch (error) {
        console.error("Error saving question:", error);
        return {
            success: false,
            error:
                error instanceof Error ? error.message : "Failed to save question",
        };
    }
}

export async function getSavedQuestions(): Promise<{
    success: boolean;
    questions?: (Question & { id: string; createdAt: Date })[];
    error?: string;
}> {
    try {
        const questions = await prisma.savedQuestion.findMany({
            orderBy: { createdAt: "desc" },
        });
        return { success: true, questions };
    } catch (error) {
        console.error("Error fetching saved questions:", error);
        return {
            success: false,
            error:
                error instanceof Error
                    ? error.message
                    : "Failed to fetch saved questions",
        };
    }
}

export async function deleteQuestion(id: string): Promise<{
    success: boolean;
    error?: string;
}> {
    try {
        await prisma.savedQuestion.delete({
            where: { id },
        });
        return { success: true };
    } catch (error) {
        console.error("Error deleting question:", error);
        return {
            success: false,
            error:
                error instanceof Error ? error.message : "Failed to delete question",
        };
    }
}
