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

    // Split questions into two columns for ÖSYM layout
    const midPoint = Math.ceil(questions.length / 2);
    const leftColumnQuestions = questions.slice(0, midPoint);
    const rightColumnQuestions = questions.slice(midPoint);

    return (
        <div className="min-h-screen bg-white">
            {/* ÖSYM Style Exam Header */}
            <div className="border-b-2 border-gray-800 py-4 px-8 bg-gray-50">
                <div className="max-w-7xl mx-auto flex items-center justify-between">
                    <div>
                        <h1 className="text-xl font-bold uppercase">
                            YDS / YÖKDİL Deneme Sınavı
                        </h1>
                        <p className="text-sm text-gray-600">Cümle Çıkarma Soruları</p>
                    </div>
                    <div className="text-right">
                        <p className="text-sm text-gray-600">Toplam Soru</p>
                        <p className="text-2xl font-bold">{questions.length}</p>
                    </div>
                </div>
            </div>

            {/* Score Display (after finishing) */}
            {isFinished && (
                <div className="border-b-2 border-gray-800 py-6 px-8 bg-gray-100">
                    <div className="max-w-7xl mx-auto">
                        <div className="flex items-center justify-center gap-4 mb-2">
                            <CheckCircle className="h-8 w-8 text-green-600" />
                            <h2 className="text-2xl font-bold">Sınav Tamamlandı</h2>
                        </div>
                        <div className="text-center">
                            <p className="text-4xl font-bold text-gray-800 mb-2">
                                Puan: {score} / {questions.length}
                            </p>
                            <p className="text-gray-600 mb-4">
                                ({Math.round((score / questions.length) * 100)}% doğru)
                            </p>
                            <button
                                onClick={onReset}
                                className="px-8 py-3 bg-gray-800 text-white font-semibold hover:bg-gray-700 transition-colors"
                            >
                                Yeni Sınav Başlat
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* ÖSYM Style Two-Column Layout */}
            <div className="max-w-7xl mx-auto px-4 py-6">
                <div className="flex gap-0 border-2 border-gray-800 bg-white">
                    {/* Left Column */}
                    <div className="flex-1 border-r border-gray-400 p-6">
                        {leftColumnQuestions.map((question, index) => (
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

                    {/* Center Divider Line (red like ÖSYM) */}
                    <div className="w-1 bg-red-500" />

                    {/* Right Column */}
                    <div className="flex-1 p-6">
                        {rightColumnQuestions.map((question, index) => {
                            const actualIndex = midPoint + index;
                            return (
                                <QuestionCard
                                    key={actualIndex}
                                    question={question}
                                    questionNumber={actualIndex + 1}
                                    selectedAnswer={answers[actualIndex] ?? null}
                                    onSelectAnswer={(answer) =>
                                        handleSelectAnswer(actualIndex, answer)
                                    }
                                    isFinished={isFinished}
                                />
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* Finish Button */}
            {!isFinished && (
                <div className="sticky bottom-0 bg-white border-t-2 border-gray-800 py-4 px-8">
                    <div className="max-w-7xl mx-auto flex items-center justify-between">
                        <p className="text-gray-600">
                            {Object.keys(answers).filter((k) => answers[parseInt(k)] !== null).length} / {questions.length} soru cevaplandı
                        </p>
                        <button
                            onClick={handleFinishExam}
                            disabled={!allAnswered}
                            className={`px-8 py-3 font-bold text-lg transition-colors ${allAnswered
                                    ? "bg-gray-800 text-white hover:bg-gray-700"
                                    : "bg-gray-300 text-gray-500 cursor-not-allowed"
                                }`}
                        >
                            Sınavı Bitir
                        </button>
                    </div>
                    {!allAnswered && (
                        <p className="max-w-7xl mx-auto mt-2 text-sm text-gray-500">
                            Sınavı bitirmeden önce tüm soruları cevaplayınız.
                        </p>
                    )}
                </div>
            )}
        </div>
    );
}
