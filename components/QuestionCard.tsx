"use client";

import { useState } from "react";
import { Bookmark } from "lucide-react";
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
        <div className="mb-8 last:mb-0">
            {/* Question Number - ÖSYM Style */}
            <div className="flex items-start gap-2 mb-3">
                <span className="font-bold text-base">{questionNumber}.</span>
                <div className="flex-1">
                    {/* Paragraph with sentences - inline like ÖSYM */}
                    <p className="text-justify leading-relaxed text-sm">
                        {question.sentences.map((sentence, index) => (
                            <span
                                key={index}
                                className={`${isFinished && index + 1 === question.correctAnswer
                                        ? "bg-yellow-200 px-0.5"
                                        : ""
                                    }`}
                            >
                                <strong>({ROMAN_NUMERALS[index]})</strong> {sentence}{" "}
                            </span>
                        ))}
                    </p>
                </div>
            </div>

            {/* Answer Options - ÖSYM Grid Layout */}
            <div className="ml-4 grid grid-cols-5 gap-2 text-sm mb-2">
                {ANSWER_OPTIONS.map((option, index) => {
                    const answerValue = index + 1;
                    const isSelected = selectedAnswer === answerValue;
                    const isCorrectAnswer = question.correctAnswer === answerValue;

                    let optionClassName = "flex items-center gap-1 py-1 px-2 cursor-pointer transition-colors rounded ";

                    if (isFinished) {
                        if (isCorrectAnswer) {
                            optionClassName += "bg-green-100 text-green-800 font-bold";
                        } else if (isSelected && !isCorrectAnswer) {
                            optionClassName += "bg-red-100 text-red-800 line-through";
                        } else {
                            optionClassName += "text-gray-500";
                        }
                    } else {
                        if (isSelected) {
                            optionClassName += "bg-gray-800 text-white font-bold";
                        } else {
                            optionClassName += "hover:bg-gray-100";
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
                            <span>{option})</span>
                            <span>{ROMAN_NUMERALS[index]}</span>
                        </label>
                    );
                })}
            </div>

            {/* Explanation (shown after finishing) */}
            {isFinished && (
                <div className="ml-4 mt-3">
                    <div
                        className={`p-3 text-sm border-l-4 ${isCorrect
                                ? "bg-green-50 border-green-500 text-green-800"
                                : "bg-red-50 border-red-500 text-red-800"
                            }`}
                    >
                        <p className="font-semibold mb-1">
                            {isCorrect ? "✓ Doğru" : `✗ Yanlış (Doğru: ${ROMAN_NUMERALS[question.correctAnswer - 1]})`}
                        </p>
                        <p className="text-gray-700 text-xs">
                            <strong>Açıklama:</strong> {question.explanation}
                        </p>
                    </div>

                    {/* Save Button */}
                    <button
                        onClick={handleSave}
                        disabled={isSaving || isSaved}
                        className={`mt-2 flex items-center gap-1 text-xs px-2 py-1 rounded transition-colors ${isSaved
                                ? "text-green-600 bg-green-50"
                                : "text-gray-500 hover:text-blue-600 hover:bg-blue-50"
                            }`}
                    >
                        <Bookmark className={`h-3 w-3 ${isSaved ? "fill-current" : ""}`} />
                        {isSaved ? "Kaydedildi" : "Kaydet"}
                    </button>
                </div>
            )}
        </div>
    );
}
