import React, { useState } from 'react';
import { Search, FileText, AlertCircle, TrendingUp, CheckCircle } from 'lucide-react';

export default function PolicyMonitoringAgent() {
  const [query, setQuery] = useState('');
  const [monitoring, setMonitoring] = useState(false);
  const [report, setReport] = useState(null);
  const [error, setError] = useState('');

  const presetQueries = [
    { label: '🇰🇷 한국 AI 규제', value: 'AI regulation Korea 2025' },
    { label: '🇪🇺 EU AI Act', value: 'EU AI Act latest updates 2025' },
    { label: '📱 플랫폼 정책', value: 'social media content moderation policy changes 2025' },
    { label: '🛡️ Trust & Safety', value: 'trust and safety industry trends 2025' },
  ];

  const runMonitoring = async () => {
    if (!query.trim()) {
      setError('검색 키워드를 입력해주세요');
      return;
    }

    setMonitoring(true);
    setError('');
    setReport(null);

    try {
      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 4000,
          messages: [
            {
              role: 'user',
              content: `You are a Policy Monitoring Agent for an AI/Moderation PM.

Search the web for: "${query}"

Then create a structured report with the following sections:

1. **Executive Summary** (2-3 sentences)
2. **Key Updates** (3-5 main findings with dates)
3. **Impact Analysis** (How this affects AI/Moderation products)
4. **Recommendations** (Actionable next steps for PM)
5. **Sources** (List key sources with URLs)

Focus on recent developments (last 3 months preferred).
Be concise and actionable for a busy PM.

Return ONLY valid JSON in this exact format:
{
  "executiveSummary": "text here",
  "keyUpdates": [
    {"title": "Update 1", "date": "2025-01", "description": "details"},
    {"title": "Update 2", "date": "2025-01", "description": "details"}
  ],
  "impactAnalysis": {
    "high": ["impact 1", "impact 2"],
    "medium": ["impact 3"],
    "low": ["impact 4"]
  },
  "recommendations": ["rec 1", "rec 2", "rec 3"],
  "sources": [
    {"title": "Source 1", "url": "https://..."},
    {"title": "Source 2", "url": "https://..."}
  ]
}`
            }
          ],
          tools: [
            {
              type: 'web_search_20250305',
              name: 'web_search'
            }
          ]
        })
      });

      const data = await response.json();
      
      // Extract text from all content blocks
      const fullText = data.content
        .filter(block => block.type === 'text')
        .map(block => block.text)
        .join('\n');

      // Clean and parse JSON
      let cleanedText = fullText.trim();
      cleanedText = cleanedText.replace(/```json\n?/g, '').replace(/```\n?/g, '');
      
      const parsedReport = JSON.parse(cleanedText);
      setReport(parsedReport);

    } catch (err) {
      console.error('Error:', err);
      setError(`오류가 발생했습니다: ${err.message}`);
    } finally {
      setMonitoring(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-6">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-xl shadow-sm p-8 mb-6 border border-slate-200">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 bg-blue-500 rounded-lg">
              <Search className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-800">Policy Monitoring Agent</h1>
              <p className="text-slate-600">AI & Moderation 정책 동향 자동 분석</p>
            </div>
          </div>

          {/* Preset Queries */}
          <div className="flex flex-wrap gap-2 mb-4">
            {presetQueries.map((preset, idx) => (
              <button
                key={idx}
                onClick={() => setQuery(preset.value)}
                className="px-3 py-1.5 text-sm bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
              >
                {preset.label}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="flex gap-2">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && runMonitoring()}
              placeholder="검색 키워드 입력 (예: AI regulation Korea 2025)"
              className="flex-1 px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              disabled={monitoring}
            />
            <button
              onClick={runMonitoring}
              disabled={monitoring}
              className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:bg-slate-300 disabled:cursor-not-allowed transition-colors font-medium"
            >
              {monitoring ? '분석 중...' : '모니터링 시작'}
            </button>
          </div>

          {error && (
            <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-2">
              <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
              <p className="text-red-700">{error}</p>
            </div>
          )}
        </div>

        {/* Loading State */}
        {monitoring && (
          <div className="bg-white rounded-xl shadow-sm p-8 text-center">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-slate-200 border-t-blue-500 mb-4"></div>
            <p className="text-slate-600">웹 검색 및 분석 중...</p>
          </div>
        )}

        {/* Report Display */}
        {report && (
          <div className="space-y-6">
            {/* Executive Summary */}
            <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">
              <div className="flex items-center gap-2 mb-3">
                <FileText className="w-5 h-5 text-blue-500" />
                <h2 className="text-xl font-bold text-slate-800">Executive Summary</h2>
              </div>
              <p className="text-slate-700 leading-relaxed">{report.executiveSummary}</p>
            </div>

            {/* Key Updates */}
            <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp className="w-5 h-5 text-green-500" />
                <h2 className="text-xl font-bold text-slate-800">Key Updates</h2>
              </div>
              <div className="space-y-4">
                {report.keyUpdates.map((update, idx) => (
                  <div key={idx} className="border-l-4 border-blue-500 pl-4 py-2">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <h3 className="font-semibold text-slate-800">{update.title}</h3>
                      <span className="text-sm text-slate-500 whitespace-nowrap">{update.date}</span>
                    </div>
                    <p className="text-slate-600">{update.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Impact Analysis */}
            <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">
              <div className="flex items-center gap-2 mb-4">
                <AlertCircle className="w-5 h-5 text-orange-500" />
                <h2 className="text-xl font-bold text-slate-800">Impact Analysis</h2>
              </div>
              <div className="space-y-4">
                {report.impactAnalysis.high && report.impactAnalysis.high.length > 0 && (
                  <div>
                    <h3 className="font-semibold text-red-600 mb-2">🔴 High Impact</h3>
                    <ul className="space-y-1 ml-4">
                      {report.impactAnalysis.high.map((item, idx) => (
                        <li key={idx} className="text-slate-700">• {item}</li>
                      ))}
                    </ul>
                  </div>
                )}
                {report.impactAnalysis.medium && report.impactAnalysis.medium.length > 0 && (
                  <div>
                    <h3 className="font-semibold text-orange-600 mb-2">🟡 Medium Impact</h3>
                    <ul className="space-y-1 ml-4">
                      {report.impactAnalysis.medium.map((item, idx) => (
                        <li key={idx} className="text-slate-700">• {item}</li>
                      ))}
                    </ul>
                  </div>
                )}
                {report.impactAnalysis.low && report.impactAnalysis.low.length > 0 && (
                  <div>
                    <h3 className="font-semibold text-green-600 mb-2">🟢 Low Impact</h3>
                    <ul className="space-y-1 ml-4">
                      {report.impactAnalysis.low.map((item, idx) => (
                        <li key={idx} className="text-slate-700">• {item}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>

            {/* Recommendations */}
            <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">
              <div className="flex items-center gap-2 mb-4">
                <CheckCircle className="w-5 h-5 text-purple-500" />
                <h2 className="text-xl font-bold text-slate-800">Recommendations</h2>
              </div>
              <ul className="space-y-3">
                {report.recommendations.map((rec, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-6 h-6 bg-purple-100 text-purple-700 rounded-full flex items-center justify-center text-sm font-semibold">
                      {idx + 1}
                    </span>
                    <span className="text-slate-700 pt-0.5">{rec}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Sources */}
            <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">
              <h2 className="text-xl font-bold text-slate-800 mb-4">Sources</h2>
              <div className="space-y-2">
                {report.sources.map((source, idx) => (
                  <a
                    key={idx}
                    href={source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block p-3 bg-slate-50 hover:bg-slate-100 rounded-lg transition-colors"
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-blue-600 hover:underline">{source.title}</span>
                      <span className="text-slate-400">↗</span>
                    </div>
                    <div className="text-sm text-slate-500 truncate">{source.url}</div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
