import type { Word } from "./Wordlist";

const WordCard = ({ word }: { word: Word }) => {
  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-lg p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] border border-amber-200">
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <h3 className="text-xl font-bold text-amber-900 mb-1">
            {word.orang_asli}
          </h3>
          <p className="text-gray-700 text-lg">{word.english}</p>
          {word.pronunciation && (
            <p className="text-sm text-gray-600 italic mt-1">
              /{word.pronunciation}/
            </p>
          )}
        </div>
        <span className="px-3 py-1 bg-amber-100 text-amber-800 rounded-full text-xs font-medium">
          {word.category}
        </span>
      </div>

      {word.example_sentence && (
        <div className="mt-4 p-3 bg-amber-50 rounded-md border-l-4 border-amber-300">
          <p className="text-sm text-gray-700 italic">
            "{word.example_sentence}"
          </p>
        </div>
      )}

      {word.audio_url && (
        <button className="mt-4 flex items-center text-amber-700 hover:text-amber-900 transition-colors">
          <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M9.383 3.076A1 1 0 0110 4v12a1 1 0 01-1.617.786L4.745 13H2a1 1 0 01-1-1V8a1 1 0 011-1h2.745l3.638-3.786zm1.617 5.237a3 3 0 000 3.374l1.06-1.06a1.5 1.5 0 000-1.248l-1.06-1.066z"
              clipRule="evenodd"
            />
          </svg>
          Listen
        </button>
      )}
    </div>
  );
};

export default WordCard;
