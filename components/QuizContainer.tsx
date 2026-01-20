"use client";

import { useState } from "react";
import { Question } from "@/app/actions";
import { QuestionCard } from "./QuestionCard";
import { CheckCircle } from "lucide-react";

interface QuizContainerProps {
    questions: Question[];
    onReset: () => void;
}

export function QuizContainer({ questions, onReset }: QuizContainerProps) {
    const [answers, setAnswers] = useState<Record<number, number | null>>({});
    const [isFinished, setIsFinished] = useState(false);

    const handleSelectAnswer = (questionIndex: number, answer: number) => {
        if (isFinished) return;
        setAnswers((prev) => ({ ...prev, [questionIndex]: answer }));
    };

    const handleFinishExam = () => {
        setIsFinished(true);
        // Scroll to top to see results
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const calculateScore = () => {
        let correct = 0;
        questions.forEach((question, index) => {
            if (answers[index] === question.correctAnswer) {
                correct++;
            }
        });
        return correct;
    };

    const allAnswered = questions.every(
        (_, index) => answers[index] !== undefined && answers[index] !== null
    );
    const score = calculateScore();

    return (
        <div className="max-w-4xl mx-auto">
            {/* Exam Header */}
            <div className="text-center mb-8 border-b-2 border-gray-800 pb-4">
                <h1 className="text-2xl font-bold uppercase tracking-wide mb-2">
                    YDS / YÖKDİL Practice Exam
                </h1>
                <p className="text-gray-600">Irrelevant Sentence Questions</p>
            </div>

            {/* Score Display (after finishing) */}
            {isFinished && (
                <div className="mb-8 p-6 bg-gray-50 border-2 border-gray-800 text-center">
                    <div className="flex items-center justify-center gap-2 mb-2">
                        <CheckCircle className="h-8 w-8 text-green-600" />
                        <h2 className="text-2xl font-bold">Exam Completed</h2>
                    </div>
                    <p className="text-3xl font-bold text-gray-800 mb-2">
                        Score: {score} / {questions.length}
                    </p>
                    <p className="text-gray-600">
                        ({Math.round((score / questions.length) * 100)}% correct)
                    </p>
                    <button
                        onClick={onReset}
                        className="mt-4 px-6 py-2 bg-gray-800 text-white font-semibold hover:bg-gray-700 transition-colors"
                    >
                        Start New Exam
                    </button>
                </div>
            )}

            {/* Questions */}
            <div className="space-y-6">
                {questions.map((question, index) => (
                    <QuestionCard
                        key={index}
                        question={question}
                        questionNumber={index + 1}
                        selectedAnswer={answers[index] ?? null}
                        onSelectAnswer={(answer) => handleSelectAnswer(index, answer)}
                        isFinished={isFinished}
                    />
                ))}
            </div>

            {/* Finish Button */}
            {!isFinished && (
                <div className="mt-8 text-center border-t-2 border-gray-800 pt-6">
                    <button
                        onClick={handleFinishExam}
                        disabled={!allAnswered}
                        className={`px-8 py-3 font-bold text-lg transition-colors ${allAnswered
                                ? "bg-gray-800 text-white hover:bg-gray-700"
                                : "bg-gray-300 text-gray-500 cursor-not-allowed"
                            }`}
                    >
                        Finish Exam
                    </button>
                    {!allAnswered && (
                        <p className="mt-2 text-sm text-gray-500">
                            Please answer all questions before finishing.
                        </p>
                    )}
                </div>
            )}
        </div>
    );
}
