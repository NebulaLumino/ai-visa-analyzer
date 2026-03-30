"use client";
import { useState } from "react";

export default function VisaAnalyzerPage() {
  const [nationality, setNationality] = useState("");
  const [destination, setDestination] = useState("");
  const [travelDate, setTravelDate] = useState("");
  const [passportExpiry, setPassportExpiry] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleGenerate(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setOutput("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: `You are a visa and international travel requirements expert. Analyze entry requirements for:

- Traveler's Nationality: ${nationality}
- Destination Country: ${destination}
- Planned Travel Date: ${travelDate}
- Passport Expiry Date: ${passportExpiry}

Provide a comprehensive analysis covering:
1. Visa Requirements — Does this nationality need a visa? What type?
2. Visa-Free Entry — Any exceptions, e-waivers, or on-arrival options?
3. Passport Validity — Minimum validity required (usually 6 months from arrival)
4. Vaccination Requirements — Any required or recommended vaccines
5. Customs Declaration — What must be declared
6. Application Tips — Documents needed, processing time, fees, interview tips
7. Extension & Overstay — What happens if you overstay
8. Special Circumstances — Transit visas, multiple entries, work/student visas

Format as clear markdown with headers and bullet points. Be specific with country names and requirements.`,
        }),
      });
      const data = await res.json();
      setOutput(data.result || data.error || "An error occurred.");
    } catch {
      setOutput("Failed to connect to the server.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold mb-2" style={{ color: "hsl(30, 70%, 55%)" }}>
            Visa & Entry Requirement Analyzer
          </h1>
          <p className="text-gray-400">Enter your nationality and destination for a complete entry requirement breakdown</p>
        </div>

        <form onSubmit={handleGenerate} className="bg-gray-800 rounded-2xl p-6 space-y-4 shadow-xl mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-300 mb-1">Your Nationality</label>
              <input value={nationality} onChange={e => setNationality(e.target.value)} required placeholder="e.g. United States" className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2.5 text-white placeholder-gray-400 focus:outline-none focus:border-orange-400 transition" />
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1">Destination Country</label>
              <input value={destination} onChange={e => setDestination(e.target.value)} required placeholder="e.g. Japan" className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2.5 text-white placeholder-gray-400 focus:outline-none focus:border-orange-400 transition" />
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1">Planned Travel Date</label>
              <input type="date" value={travelDate} onChange={e => setTravelDate(e.target.value)} className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-orange-400 transition" />
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1">Passport Expiry Date</label>
              <input type="date" value={passportExpiry} onChange={e => setPassportExpiry(e.target.value)} className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-orange-400 transition" />
            </div>
          </div>
          <button type="submit" disabled={loading} className="w-full py-3 rounded-lg font-semibold text-white transition hover:opacity-90 disabled:opacity-50" style={{ backgroundColor: "hsl(30, 70%, 55%)" }}>
            {loading ? "Analyzing Requirements..." : "Analyze Visa Requirements"}
          </button>
        </form>

        {output && (
          <div className="bg-gray-800 rounded-2xl p-6 shadow-xl">
            <h2 className="text-xl font-semibold mb-4" style={{ color: "hsl(30, 70%, 55%)" }}>Analysis Results</h2>
            <div className="prose prose-invert prose-sm max-w-none text-gray-300 whitespace-pre-wrap">{output}</div>
          </div>
        )}
      </div>
    </div>
  );
}
