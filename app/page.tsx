"use client";

import { useState } from "react";
import Link from "next/link";
import { BookOpen, Bookmark, GraduationCap } from "lucide-react";
import { generateQuestions, Question } from "./actions";
import { QuizContainer } from "@/components/QuizContainer";
import { LoadingSpinner } from "@/components/LoadingSpinner";

type AppState = "home" | "loading" | "quiz" | "error";

export default function Home() {
  const [state, setState] = useState<AppState>("home");
  const [questions, setQuestions] = useState<Question[]>([]);
  const [error, setError] = useState<string>("");

  const handleStartExam = async () => {
    setState("loading");
    setError("");

    const result = await generateQuestions();

    if (result.success && result.questions) {
      setQuestions(result.questions);
      setState("quiz");
    } else {
      setError(result.error || "Failed to generate questions");
      setState("error");
    }
  };

  const handleReset = () => {
    setQuestions([]);
    setState("home");
  };

  // Loading State
  if (state === "loading") {
    return (
      <main className="min-h-screen flex items-center justify-center p-8">
        <LoadingSpinner message="Generating your exam questions..." />
      </main>
    );
  }

  // Error State
  if (state === "error") {
    return (
      <main className="min-h-screen flex items-center justify-center p-8">
        <div className="text-center max-w-md">
          <div className="text-red-600 text-6xl mb-4">⚠</div>
          <h2 className="text-2xl font-bold mb-4">Error</h2>
          <p className="text-gray-600 mb-6">{error}</p>
          <button
            onClick={() => setState("home")}
            className="px-6 py-3 bg-gray-800 text-white font-semibold hover:bg-gray-700 transition-colors"
          >
            Go Back
          </button>
        </div>
      </main>
    );
  }

  // Quiz State
  if (state === "quiz" && questions.length > 0) {
    return (
      <main className="min-h-screen p-8">
        <QuizContainer questions={questions} onReset={handleReset} />
      </main>
    );
  }

  // Home State
  return (
    <main className="min-h-screen flex items-center justify-center p-8">
      <div className="max-w-2xl w-full text-center">
        {/* Header */}
        <div className="mb-12">
          <GraduationCap className="w-16 h-16 mx-auto mb-4 text-gray-800" />
          <h1 className="text-4xl font-bold mb-4 uppercase tracking-wide">
            YDS / YÖKDİL
          </h1>
          <h2 className="text-2xl font-semibold text-gray-700 mb-2">
            Irrelevant Sentence Practice
          </h2>
          <p className="text-gray-600">
            AI-powered exam preparation with realistic questions
          </p>
        </div>

        {/* Description Box */}
        <div className="border-2 border-gray-800 p-6 mb-8 bg-white text-left">
          <h3 className="font-bold text-lg mb-3">Question Type:</h3>
          <p className="text-gray-700 mb-4">
            Each question contains a paragraph with five sentences labeled{" "}
            <strong>(I)</strong> to <strong>(V)</strong>. Four sentences support
            a coherent main idea, while one sentence disrupts the logical flow.
            Your task is to identify the irrelevant sentence.
          </p>
          <div className="bg-gray-50 p-4 border border-gray-200">
            <p className="text-sm text-gray-600">
              <strong>Format:</strong> 6 questions per exam
              <br />
              <strong>Options:</strong> A) I, B) II, C) III, D) IV, E) V
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={handleStartExam}
            className="flex items-center justify-center gap-3 px-8 py-4 bg-gray-800 text-white font-bold text-lg hover:bg-gray-700 transition-colors"
          >
            <BookOpen className="w-6 h-6" />
            Start Exam
          </button>
          <Link
            href="/saved"
            className="flex items-center justify-center gap-3 px-8 py-4 border-2 border-gray-800 text-gray-800 font-bold text-lg hover:bg-gray-100 transition-colors"
          >
            <Bookmark className="w-6 h-6" />
            My Saved Questions
          </Link>
        </div>

        {/* Footer */}
        <p className="mt-12 text-sm text-gray-500">
          Questions are generated using AI and are designed to match the style
          and difficulty of actual YDS/YÖKDİL exams.
        </p>
      </div>
    </main>
  );
}
