import { useState } from 'react';

export default function useAnalyze() {
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const analyze = async (copy, tools) => {
    setLoading(true);
    setError(null);
    setResults(null);

    try {
      const response = await fetch('https://verdikt-57d8.onrender.com/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ copy, tools }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || `Server error ${response.status}`);
      }

      setResults(data);
    } catch (err) {
      setError(err.message || 'Analysis failed. Check your connection and try again.');
    } finally {
      setLoading(false);
    }
  };

  return { analyze, results, loading, error };
}
