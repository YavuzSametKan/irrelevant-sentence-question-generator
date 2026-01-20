"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Trash2, BookOpen } from "lucide-react";
import { getSavedQuestions, deleteQuestion, Question } from "@/app/actions";
import { LoadingSpinner } from "@/components/LoadingSpinner";

interface SavedQuestion extends Question {
    id: string;
    createdAt: Date;
}

const ROMAN_NUMERALS = ["I", "II", "III", "IV", "V"];

export default function SavedQuestionsPage() {
    const [questions, setQuestions] = useState<SavedQuestion[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string>("");
    const [deletingId, setDeletingId] = useState<string | null>(null);

    useEffect(() => {
        loadQuestions();
    }, []);

    const loadQuestions = async () => {
        setIsLoading(true);
        const result = await getSavedQuestions();
        if (result.success && result.questions) {
            setQuestions(result.questions);
        } else {
            setError(result.error || "Failed to load saved questions");
        }
        setIsLoading(false);
    };

    const handleDelete = async (id: string) => {
        setDeletingId(id);
        const result = await deleteQuestion(id);
        if (result.success) {
            setQuestions((prev) => prev.filter((q) => q.id !== id));
        }
        setDeletingId(null);
    };

    if (isLoading) {
        return (
            <main className="min-h-screen flex items-center justify-center p-8">
                <LoadingSpinner message="Loading saved questions..." />
            </main>
        );
    }

    return (
        <main className="min-h-screen p-8">
            <div className="max-w-4xl mx-auto">
                {/* Header */}
                <div className="flex items-center justify-between mb-8 pb-4 border-b-2 border-gray-800">
                    <div>
                        <Link
                            href="/"
                            className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-800 mb-2"
                        >
                            <ArrowLeft className="w-4 h-4" />
                            Back to Home
                        </Link>
                        <h1 className="text-2xl font-bold uppercase tracking-wide">
                            My Saved Questions
                        </h1>
                    </div>
                    <BookOpen className="w-10 h-10 text-gray-800" />
                </div>

                {/* Error State */}
                {error && (
                    <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700">
                        {error}
                    </div>
                )}

                {/* Empty State */}
                {!error && questions.length === 0 && (
                    <div className="text-center py-16">
                        <BookOpen className="w-16 h-16 mx-auto mb-4 text-gray-400" />
                        <h2 className="text-xl font-semibold text-gray-600 mb-2">
                            No Saved Questions
                        </h2>
                        <p className="text-gray-500 mb-6">
                            Complete an exam and save questions to review them later.
                        </p>
                        <Link
                            href="/"
                            className="inline-flex items-center gap-2 px-6 py-3 bg-gray-800 text-white font-semibold hover:bg-gray-700 transition-colors"
                        >
                            Start an Exam
                        </Link>
                    </div>
                )}

                {/* Saved Questions List */}
                {questions.length > 0 && (
                    <div className="space-y-6">
                        {questions.map((question, index) => (
                            <div
                                key={question.id}
                                className="border border-gray-300 bg-white p-6 shadow-sm"
                            >
                                {/* Question Header */}
                                <div className="flex items-start justify-between mb-4">
                                    <div>
                                        <h3 className="text-lg font-bold text-gray-900">
                                            Saved Question #{index + 1}
                                        </h3>
                                        <p className="text-sm text-gray-500">
                                            Saved on{" "}
                                            {new Date(question.createdAt).toLocaleDateString("en-US", {
                                                year: "numeric",
                                                month: "short",
                                                day: "numeric",
                                            })}
                                        </p>
                                    </div>
                                    <button
                                        onClick={() => handleDelete(question.id)}
                                        disabled={deletingId === question.id}
                                        className="p-2 text-red-500 hover:text-red-700 hover:bg-red-50 rounded transition-colors disabled:opacity-50"
                                        title="Delete Question"
                                    >
                                        <Trash2 className="w-5 h-5" />
                                    </button>
                                </div>

                                {/* Paragraph with sentences */}
                                <div className="mb-4 text-justify leading-relaxed">
                                    {question.sentences.map((sentence, sIndex) => (
                                        <span
                                            key={sIndex}
                                            className={`${sIndex + 1 === question.correctAnswer
                                                    ? "bg-green-100 text-green-800 px-1"
                                                    : ""
                                                }`}
                                        >
                                            <strong>({ROMAN_NUMERALS[sIndex]})</strong> {sentence}{" "}
                                        </span>
                                    ))}
                                </div>

                                {/* Answer and Explanation */}
                                <div className="mt-4 p-4 bg-gray-50 border-l-4 border-gray-800">
                                    <p className="font-semibold mb-1">
                                        Correct Answer: {ROMAN_NUMERALS[question.correctAnswer - 1]}
                                    </p>
                                    <p className="text-gray-700">
                                        <strong>Explanation:</strong> {question.explanation}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </main>
    );
}
