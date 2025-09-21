import { useQuery } from "@tanstack/react-query";
import { useState, useMemo, useEffect } from "react";
import WordCard from "./WordCard";
import { Loader, Loader2 } from "lucide-react";
import { MoveLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

export interface Word {
  id: string;
  orang_asli: string;
  english: string;
  pronunciation?: string;
  category: string;
  example_sentence?: string;
  audio_url?: string;
}

const Wordlist = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [searchTermDebounced, setSearchTermDebounced] = useState(searchTerm);
  const [selectedCategory, setSelectedCategory] = useState("All");

  const { data: categories, isLoading: isCategoriesLoading } = useQuery({
    queryKey: ["category"],
    queryFn: async () => {
      const data = await fetch("http://localhost:3000/categories");

      return data.json();
    },
  });

  const {
    data: wordlist,
    isLoading: wordlistLoading,
    refetch: refetchWordlist,
  } = useQuery({
    queryKey: ["wordlist"],
    queryFn: async () => {
      const queryParams = new URLSearchParams();
      if (searchTermDebounced) {
        queryParams.set("query", searchTermDebounced);
      }
      if (selectedCategory !== "All") {
        queryParams.set("category", selectedCategory);
      }

      const data = await fetch(
        `http://localhost:3000/word-list?${queryParams.toString()}`
      );

      return data.json();
    },
  });

  useEffect(() => {
    const debouncedSearchTerm = setTimeout(() => {
      setSearchTermDebounced(searchTerm);
    }, 500);

    return () => clearTimeout(debouncedSearchTerm);
  }, [searchTerm]);

  useEffect(() => {
    refetchWordlist();
  }, [searchTermDebounced, selectedCategory]);

  // Show loading state
  if (isCategoriesLoading || wordlistLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="text-center">
          <Loader2 className="w-10 h-10 animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Loading words...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header Section */}
      <div className="relative text-center mb-8">
        <MoveLeft size={40}
          className="absolute top-2 left-10 text-[#793d2b] cursor-pointer"
          onClick={() => navigate("/")}
        />
        <h1 className="text-4xl font-bold text-amber-900 mb-2">
          Orang Asli Word List
        </h1>
        <p className="text-gray-600">
          Discover and learn traditional Orang Asli words
        </p>
      </div>

      {/* Search and Filter Section */}
      <div className="mb-8 space-y-4">
        <div className="relative max-w-md mx-auto">
          <input
            type="text"
            placeholder="Search for words..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-4 py-3 pr-10 rounded-lg border border-amber-300 focus:ring-2 focus:ring-amber-500 focus:border-transparent bg-white/80 backdrop-blur-sm"
          />
          <svg
            className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>

        <div className="flex flex-wrap justify-center gap-2">
          <button
            key={"All"}
            onClick={() => setSelectedCategory("All")}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              selectedCategory === "All"
                ? "bg-amber-600 text-white"
                : "bg-white/80 text-amber-700 hover:bg-amber-100 border border-amber-300"
            }`}
          >
            All
          </button>
          <>
            {categories?.data.map((category: string) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  selectedCategory === category
                    ? "bg-amber-600 text-white"
                    : "bg-white/80 text-amber-700 hover:bg-amber-100 border border-amber-300"
                }`}
              >
                {category}
              </button>
            ))}
          </>
        </div>
      </div>

      {/* Results Info */}
      <div className="mb-6 text-center">
        <p className="text-gray-600">
          {wordlist.data.length === 0
            ? "No words found"
            : `Showing ${wordlist.data.length} word${
                wordlist.data.length === 1 ? "" : "s"
              }`}
          {searchTerm && ` for "${searchTerm}"`}
          {selectedCategory !== "All" && ` in ${selectedCategory}`}
        </p>
      </div>

      {/* Words Grid */}
      {wordlist?.data.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {wordlist.data.map((word: Word) => (
            <WordCard key={word.id} word={word} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <svg
            className="w-16 h-16 text-gray-300 mx-auto mb-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-6-4h6m2 5.291A7.962 7.962 0 0012 15c-2.34 0-4.467-.881-6.08-2.33l-.147-.15a7.96 7.96 0 01-1.666-2.484A10.001 10.001 0 0012 3c4.97 0 9.185 3.623 9.917 8.291-.32.766-.74 1.487-1.246 2.153z"
            />
          </svg>
          <p className="text-gray-500">No words match your search criteria</p>
          <button
            onClick={() => {
              setSearchTerm("");
              setSelectedCategory("All");
            }}
            className="mt-4 px-4 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors"
          >
            Clear Filters
          </button>
        </div>
      )}
    </div>
  );
};

export default Wordlist;
