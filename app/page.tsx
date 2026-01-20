"use client";

import { useState } from "react";
import Link from "next/link";
import { BookOpen, Bookmark, GraduationCap, X } from "lucide-react";
import { generateQuestions, Question } from "./actions";
import { QuizContainer } from "@/components/QuizContainer";
import { LoadingSpinner } from "@/components/LoadingSpinner";

type AppState = "home" | "selectCount" | "loading" | "quiz" | "error";

export default function Home() {
  const [state, setState] = useState<AppState>("home");
  const [questions, setQuestions] = useState<Question[]>([]);
  const [error, setError] = useState<string>("");
  const [questionCount, setQuestionCount] = useState<number>(6);

  const handleStartExam = () => {
    setState("selectCount");
  };

  const handleConfirmCount = async () => {
    setState("loading");
    setError("");

    const result = await generateQuestions(questionCount);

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

  // Question Count Selection Modal
  if (state === "selectCount") {
    return (
      <main className="min-h-screen flex items-center justify-center p-8">
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white border-2 border-gray-800 p-8 max-w-md w-full relative">
            <button
              onClick={() => setState("home")}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-800"
            >
              <X className="w-6 h-6" />
            </button>

            <h2 className="text-2xl font-bold mb-6 text-center">Soru Sayısı Seçin</h2>

            <div className="mb-8">
              <label className="block text-gray-700 mb-3 text-center">
                Kaç soru üretilsin? (1-10)
              </label>
              <div className="flex items-center justify-center gap-4">
                <button
                  onClick={() => setQuestionCount(Math.max(1, questionCount - 1))}
                  className="w-12 h-12 border-2 border-gray-800 text-xl font-bold hover:bg-gray-100"
                  disabled={questionCount <= 1}
                >
                  −
                </button>
                <input
                  type="number"
                  min={1}
                  max={10}
                  value={questionCount}
                  onChange={(e) => setQuestionCount(Math.min(10, Math.max(1, parseInt(e.target.value) || 1)))}
                  className="w-20 h-12 text-center text-2xl font-bold border-2 border-gray-800"
                />
                <button
                  onClick={() => setQuestionCount(Math.min(10, questionCount + 1))}
                  className="w-12 h-12 border-2 border-gray-800 text-xl font-bold hover:bg-gray-100"
                  disabled={questionCount >= 10}
                >
                  +
                </button>
              </div>
            </div>

            {/* Quick select buttons */}
            <div className="flex justify-center gap-2 mb-8">
              {[2, 4, 6, 8, 10].map((num) => (
                <button
                  key={num}
                  onClick={() => setQuestionCount(num)}
                  className={`px-4 py-2 border-2 font-semibold transition-colors ${questionCount === num
                      ? "border-gray-800 bg-gray-800 text-white"
                      : "border-gray-300 hover:border-gray-800"
                    }`}
                >
                  {num}
                </button>
              ))}
            </div>

            <button
              onClick={handleConfirmCount}
              className="w-full py-4 bg-gray-800 text-white font-bold text-lg hover:bg-gray-700 transition-colors flex items-center justify-center gap-3"
            >
              <BookOpen className="w-6 h-6" />
              Sınava Başla
            </button>
          </div>
        </div>
      </main>
    );
  }

  // Loading State
  if (state === "loading") {
    return (
      <main className="min-h-screen flex items-center justify-center p-8">
        <LoadingSpinner message={`${questionCount} soru üretiliyor...`} />
      </main>
    );
  }

  // Error State
  if (state === "error") {
    return (
      <main className="min-h-screen flex items-center justify-center p-8">
        <div className="text-center max-w-md">
          <div className="text-red-600 text-6xl mb-4">⚠</div>
          <h2 className="text-2xl font-bold mb-4">Hata</h2>
          <p className="text-gray-600 mb-6">{error}</p>
          <button
            onClick={() => setState("home")}
            className="px-6 py-3 bg-gray-800 text-white font-semibold hover:bg-gray-700 transition-colors"
          >
            Geri Dön
          </button>
        </div>
      </main>
    );
  }

  // Quiz State
  if (state === "quiz" && questions.length > 0) {
    return (
      <main className="min-h-screen bg-white">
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
            Cümle Çıkarma Soruları
          </h2>
          <p className="text-gray-600">
            Yapay zeka destekli sınav hazırlığı
          </p>
        </div>

        {/* Description Box */}
        <div className="border-2 border-gray-800 p-6 mb-8 bg-white text-left">
          <h3 className="font-bold text-lg mb-3">Soru Tipi:</h3>
          <p className="text-gray-700 mb-4">
            Her soru, <strong>(I)</strong> ile <strong>(V)</strong> arasında numaralandırılmış
            beş cümleden oluşan bir paragraf içerir. Dört cümle tutarlı bir ana fikri desteklerken,
            bir cümle mantıksal akışı bozar. Göreviniz anlam bütünlüğünü bozan cümleyi bulmaktır.
          </p>
          <div className="bg-gray-50 p-4 border border-gray-200">
            <p className="text-sm text-gray-600">
              <strong>Format:</strong> 1-10 arası soru seçebilirsiniz
              <br />
              <strong>Seçenekler:</strong> A) I, B) II, C) III, D) IV, E) V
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
            Sınava Başla
          </button>
          <Link
            href="/saved"
            className="flex items-center justify-center gap-3 px-8 py-4 border-2 border-gray-800 text-gray-800 font-bold text-lg hover:bg-gray-100 transition-colors"
          >
            <Bookmark className="w-6 h-6" />
            Kayıtlı Sorular
          </Link>
        </div>

        {/* Footer */}
        <p className="mt-12 text-sm text-gray-500">
          Sorular yapay zeka ile üretilmektedir ve gerçek YDS/YÖKDİL sınavlarının
          tarzına ve zorluğuna uygun olacak şekilde tasarlanmıştır.
        </p>
      </div>
    </main>
  );
}
