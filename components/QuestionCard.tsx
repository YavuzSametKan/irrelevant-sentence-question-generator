"use client";

import { useState } from "react";
import { Bookmark, Check, X } from "lucide-react";
import { Question, saveQuestion } from "@/app/actions";

interface QuestionCardProps {
    question: Question;
    questionNumber: number;
    selectedAnswer: number | null;
    onSelectAnswer: (answer: number) => void;
    isFinished: boolean;
}

const ROMAN_NUMERALS = ["I", "II", "III", "IV", "V"];
const ANSWER_OPTIONS = ["A", "B", "C", "D", "E"];

export function QuestionCard({
    question,
    questionNumber,
    selectedAnswer,
    onSelectAnswer,
    isFinished,
}: QuestionCardProps) {
    const [isSaving, setIsSaving] = useState(false);
    const [isSaved, setIsSaved] = useState(false);

    const isCorrect = selectedAnswer === question.correctAnswer;

    const handleSave = async () => {
        if (isSaved || isSaving) return;
        setIsSaving(true);
        const result = await saveQuestion(question);
        if (result.success) {
            setIsSaved(true);
        }
        setIsSaving(false);
    };

    return (
        <div className="border border-gray-300 bg-white p-6 mb-6 shadow-sm">
            {/* Question Header */}
            <div className="flex items-start justify-between mb-4">
                <h3 className="text-lg font-bold text-gray-900">
                    Question {questionNumber}
                </h3>
                {isFinished && (
                    <button
                        onClick={handleSave}
                        disabled={isSaving || isSaved}
                        className={`p-2 rounded transition-colors ${isSaved
                                ? "text-green-600 bg-green-50"
                                : "text-gray-500 hover:text-blue-600 hover:bg-blue-50"
                            }`}
                        title={isSaved ? "Saved" : "Save Question"}
                    >
                        <Bookmark
                            className={`h-5 w-5 ${isSaved ? "fill-current" : ""}`}
                        />
                    </button>
                )}
            </div>

            {/* Paragraph with sentences */}
            <div className="mb-6 text-justify leading-relaxed">
                {question.sentences.map((sentence, index) => (
                    <span
                        key={index}
                        className={`${isFinished && index + 1 === question.correctAnswer
                                ? "bg-green-100 text-green-800 px-1"
                                : ""
                            }`}
                    >
                        <strong>({ROMAN_NUMERALS[index]})</strong> {sentence}{" "}
                    </span>
                ))}
            </div>

            {/* Answer Options */}
            <div className="space-y-2 mb-4">
                {ANSWER_OPTIONS.map((option, index) => {
                    const answerValue = index + 1;
                    const isSelected = selectedAnswer === answerValue;
                    const isCorrectAnswer = question.correctAnswer === answerValue;

                    let optionClassName =
                        "flex items-center gap-3 p-3 border rounded cursor-pointer transition-colors ";

                    if (isFinished) {
                        if (isCorrectAnswer) {
                            optionClassName += "border-green-500 bg-green-50 text-green-800";
                        } else if (isSelected && !isCorrectAnswer) {
                            optionClassName += "border-red-500 bg-red-50 text-red-800";
                        } else {
                            optionClassName += "border-gray-200 bg-gray-50 text-gray-500";
                        }
                    } else {
                        if (isSelected) {
                            optionClassName += "border-blue-500 bg-blue-50 text-blue-800";
                        } else {
                            optionClassName +=
                                "border-gray-200 hover:border-gray-400 hover:bg-gray-50";
                        }
                    }

                    return (
                        <label key={option} className={optionClassName}>
                            <input
                                type="radio"
                                name={`question-${questionNumber}`}
                                value={answerValue}
                                checked={isSelected}
                                onChange={() => onSelectAnswer(answerValue)}
                                disabled={isFinished}
                                className="sr-only"
                            />
                            <span className="w-8 h-8 flex items-center justify-center border rounded-full font-semibold text-sm">
                                {option}
                            </span>
                            <span className="flex-1">{ROMAN_NUMERALS[index]}</span>
                            {isFinished && isCorrectAnswer && (
                                <Check className="h-5 w-5 text-green-600" />
                            )}
                            {isFinished && isSelected && !isCorrectAnswer && (
                                <X className="h-5 w-5 text-red-600" />
                            )}
                        </label>
                    );
                })}
            </div>

            {/* Explanation (shown after finishing) */}
            {isFinished && (
                <div
                    className={`mt-4 p-4 rounded border-l-4 ${isCorrect
                            ? "bg-green-50 border-green-500"
                            : "bg-red-50 border-red-500"
                        }`}
                >
                    <p className="font-semibold mb-1">
                        {isCorrect ? "✓ Correct!" : "✗ Incorrect"}
                    </p>
                    <p className="text-gray-700">
                        <strong>Explanation:</strong> {question.explanation}
                    </p>
                </div>
            )}
        </div>
    );
}
