import React, { useState } from 'react';
import { Upload, FileText, CheckCircle, AlertTriangle, XCircle, Zap, Target, Eye, Plus, Copy, Check } from 'lucide-react';
import Footer from './Footer';

const ATSResumeOptimizer = () => {
  const [resumeText, setResumeText] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [analysis, setAnalysis] = useState(null);
  const [activeTab, setActiveTab] = useState('upload');
  const [showAllKeywords, setShowAllKeywords] = useState(false);
  const [selectedKeywords, setSelectedKeywords] = useState([]);
  const [keywordSuggestions, setKeywordSuggestions] = useState({});
  const [copiedKeyword, setCopiedKeyword] = useState('');

  // Sample job description for demo
  const sampleJobDesc = `Software Engineer - Full Stack Developer

We are looking for a talented Software Engineer to join our development team. The ideal candidate will have experience with JavaScript, React, Node.js, Python, and database management.

Key Responsibilities:
- Develop and maintain web applications using React and Node.js
- Work with databases (MySQL, MongoDB)
- Collaborate with cross-functional teams
- Write clean, maintainable code
- Participate in code reviews and testing

Requirements:
- Bachelor's degree in Computer Science or related field
- 3+ years of experience in software development
- Proficiency in JavaScript, React, Node.js, Python
- Experience with Git version control
- Knowledge of Agile/Scrum methodologies
- Strong problem-solving skills
- Excellent communication skills`;

  const sampleResume = `John Doe
Software Developer
Email: john.doe@email.com | Phone: (555) 123-4567

EXPERIENCE
Software Developer at Tech Company (2021-2024)
- Built web applications using JavaScript and React
- Worked with team members on various projects
- Used version control systems like Git
- Participated in meetings and code reviews

Junior Developer at StartupCorp (2019-2021)
- Developed websites and web apps
- Learned new technologies including Python
- Collaborated with designers and product managers

EDUCATION
Bachelor of Science in Computer Science
State University (2015-2019)

SKILLS
- JavaScript
- HTML/CSS
- React
- Some experience with databases
- Team collaboration`;

  const analyzeResume = () => {
    if (!resumeText.trim()) {
      alert('Please enter your resume text');
      return;
    }

    // Extract keywords from job description
    const jobKeywords = extractKeywords(jobDescription || sampleJobDesc);
    const resumeKeywords = extractKeywords(resumeText);
    
    // Calculate matches - This section compares job keywords with resume keywords
    // to find what's already included and what's missing
    
    const matchedKeywords = jobKeywords.filter(keyword => {
      // For each keyword from the job description, check if it exists in the resume
      return resumeKeywords.some(rKeyword => {
        // Convert both to lowercase for case-insensitive comparison
        const jobKeywordLower = keyword.toLowerCase();
        const resumeKeywordLower = rKeyword.toLowerCase();
        
        // Check for partial matches in both directions:
        // 1. Resume keyword contains job keyword (e.g., "javascript" in "javascript/typescript")
        // 2. Job keyword contains resume keyword (e.g., "react" matches "reactjs")
        return resumeKeywordLower.includes(jobKeywordLower) || 
               jobKeywordLower.includes(resumeKeywordLower);
      });
    });
    
    const missingKeywords = jobKeywords.filter(keyword => {
      // Find keywords from job description that don't have any match in resume
      return !matchedKeywords.some(matched => {
        const keywordLower = keyword.toLowerCase();
        const matchedLower = matched.toLowerCase();
        
        // Use same bidirectional matching logic as above
        return matchedLower.includes(keywordLower) || 
               keywordLower.includes(matchedLower);
      });
    });

    // Generate keyword suggestions
    const suggestions = generateKeywordSuggestions(missingKeywords);
    setKeywordSuggestions(suggestions);

    // ATS formatting checks
    const formatChecks = analyzeFormatting(resumeText);
    
    // Calculate ATS score
    const keywordScore = jobKeywords.length > 0 ? (matchedKeywords.length / jobKeywords.length) * 100 : 0;
    const formatScore = (formatChecks.filter(check => check.passed).length / formatChecks.length) * 100;
    const overallScore = (keywordScore * 0.6 + formatScore * 0.4);

    setAnalysis({
      overallScore: Math.round(overallScore),
      keywordScore: Math.round(keywordScore),
      formatScore: Math.round(formatScore),
      matchedKeywords,
      missingKeywords,
      formatChecks,
      suggestions: generateSuggestions(resumeText, missingKeywords, formatChecks)
    });
    
    setActiveTab('results');
  };

  const extractKeywords = (text) => {
    // Common technical and professional keywords
    const keywords = text.toLowerCase().match(/\b[\w+#.-]+\b/g) || [];
    
    // Filter for relevant keywords (remove common words)
    const commonWords = ['the', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for', 'of', 'with', 'by', 'is', 'are', 'was', 'were', 'be', 'been', 'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would', 'could', 'should', 'may', 'might', 'can', 'must', 'shall', 'we', 'our', 'you', 'your', 'they', 'their', 'this', 'that', 'these', 'those'];
    
    const filteredKeywords = keywords.filter(keyword => 
      keyword.length > 2 && 
      !commonWords.includes(keyword) &&
      !['experience', 'years', 'work', 'team', 'company', 'project', 'projects', 'including', 'such', 'using'].includes(keyword)
    );

    // Get unique keywords and filter for meaningful ones
    const uniqueKeywords = [...new Set(filteredKeywords)];
    const meaningfulKeywords = uniqueKeywords.filter(keyword => 
      /^[a-z]+$/i.test(keyword) || // single words
      /^[a-z]+\.[a-z]+$/i.test(keyword) || // like node.js
      /^[a-z]+#$/i.test(keyword) || // like c#
      /^[a-z]+-[a-z]+$/i.test(keyword) // like full-stack
    );

    return meaningfulKeywords.slice(0, 50); // limit to prevent overwhelming
  };

  const generateKeywordSuggestions = (missingKeywords) => {
    const suggestions = {};
    
    missingKeywords.forEach(keyword => {
      const lowerKeyword = keyword.toLowerCase();
      
      // Generate contextual suggestions for how to include each keyword
      if (['javascript', 'python', 'java', 'react', 'angular', 'vue'].includes(lowerKeyword)) {
        suggestions[keyword] = [
          `Developed applications using ${keyword}`,
          `Proficient in ${keyword} programming`,
          `${keyword} development experience`,
          `Built solutions with ${keyword}`
        ];
      } else if (['git', 'github', 'gitlab'].includes(lowerKeyword)) {
        suggestions[keyword] = [
          `Version control with ${keyword}`,
          `Code management using ${keyword}`,
          `Collaborated via ${keyword}`,
          `Source control: ${keyword}`
        ];
      } else if (['agile', 'scrum', 'kanban'].includes(lowerKeyword)) {
        suggestions[keyword] = [
          `${keyword} methodology experience`,
          `Worked in ${keyword} environment`,
          `${keyword} project management`,
          `Experience with ${keyword} framework`
        ];
      } else if (['mysql', 'mongodb', 'postgresql', 'database'].includes(lowerKeyword)) {
        suggestions[keyword] = [
          `Database management with ${keyword}`,
          `${keyword} query optimization`,
          `Data modeling using ${keyword}`,
          `${keyword} administration`
        ];
      } else if (['testing', 'debugging', 'troubleshooting'].includes(lowerKeyword)) {
        suggestions[keyword] = [
          `Code ${keyword} and optimization`,
          `${keyword} and quality assurance`,
          `Application ${keyword}`,
          `${keyword} best practices`
        ];
      } else {
        // Generic suggestions
        suggestions[keyword] = [
          `Experience with ${keyword}`,
          `${keyword} implementation`,
          `Knowledge of ${keyword}`,
          `${keyword} skills and expertise`
        ];
      }
    });
    
    return suggestions;
  };

  const analyzeFormatting = (text) => {
    return [
      {
        name: 'Contains Contact Information',
        passed: /email|phone|\d{3}[-.\s]?\d{3}[-.\s]?\d{4}|@/.test(text.toLowerCase()),
        description: 'Email or phone number found'
      },
      {
        name: 'Has Clear Sections',
        passed: /experience|education|skills|summary/i.test(text),
        description: 'Standard resume sections identified'
      },
      {
        name: 'Uses Standard Format',
        passed: true, // Assume true for text analysis
        description: 'Text format is ATS-friendly'
      },
      {
        name: 'Avoids Special Characters',
        passed: !/[★☆●○◆◇■□▲△→←↑↓✓✗]/g.test(text),
        description: 'No decorative symbols that ATS may not read'
      },
      {
        name: 'Reasonable Length',
        passed: text.split(/\s+/).length >= 100 && text.split(/\s+/).length <= 1000,
        description: 'Word count between 100-1000 words'
      },
      {
        name: 'Uses Action Verbs',
        passed: /(developed|created|managed|led|implemented|designed|built|analyzed|improved|collaborated|maintained)/i.test(text),
        description: 'Contains strong action verbs'
      }
    ];
  };

  const generateSuggestions = (resumeText, missingKeywords, formatChecks) => {
    const suggestions = [];
    
    if (missingKeywords.length > 0) {
      const keywordsList = showAllKeywords ? missingKeywords : missingKeywords.slice(0, 8);
      const hasMore = missingKeywords.length > 8;
      
      suggestions.push({
        type: 'keywords',
        title: 'Add Missing Keywords',
        description: `Include these important keywords: ${keywordsList.join(', ')}${!showAllKeywords && hasMore ? '...' : ''}`,
        showMore: !showAllKeywords && hasMore,
        totalCount: missingKeywords.length
      });
    }

    const failedChecks = formatChecks.filter(check => !check.passed);
    failedChecks.forEach(check => {
      suggestions.push({
        type: 'format',
        title: check.name,
        description: check.description
      });
    });

    if (!/(quantified|numbers|\d+%|\d+\s*(years|months|projects|users|revenue|increase|decrease|save|grow))/i.test(resumeText)) {
      suggestions.push({
        type: 'content',
        title: 'Add Quantifiable Achievements',
        description: 'Include specific numbers, percentages, or metrics to demonstrate impact'
      });
    }

    if (!/\b(bachelor|master|degree|certification|certified)\b/i.test(resumeText)) {
      suggestions.push({
        type: 'content',
        title: 'Include Education/Certifications',
        description: 'Add your educational background and relevant certifications'
      });
    }

    if (suggestions.length === 0) {
      suggestions.push({
        type: 'success',
        title: 'Great Resume!',
        description: 'Your resume looks well-optimized for ATS systems'
      });
    }

    return suggestions;
  };

  const toggleKeywordSelection = (keyword) => {
    setSelectedKeywords(prev => 
      prev.includes(keyword) 
        ? prev.filter(k => k !== keyword)
        : [...prev, keyword]
    );
  };

  const copyToClipboard = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKeyword(text);
      setTimeout(() => setCopiedKeyword(''), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const addKeywordsToResume = () => {
    if (selectedKeywords.length === 0) return;
    
    // Find skills section or create one
    let updatedResume = resumeText;
    const hasSkillsSection = /skills/i.test(updatedResume);
    
    if (hasSkillsSection) {
      // Add to existing skills section
      const skillsMatch = updatedResume.match(/(skills[:\s]*)([\s\S]*?)(\n\n|\n[A-Z]|$)/i);
      if (skillsMatch) {
        const beforeSkills = updatedResume.substring(0, skillsMatch.index + skillsMatch[1].length);
        const skillsContent = skillsMatch[2];
        const afterSkills = updatedResume.substring(skillsMatch.index + skillsMatch[0].length);
        
        const newSkills = selectedKeywords.map(keyword => `- ${keyword}`).join('\n');
        updatedResume = beforeSkills + skillsContent + '\n' + newSkills + afterSkills;
      }
    } else {
      // Add new skills section at the end
      const newSkillsSection = '\n\nSKILLS\n' + selectedKeywords.map(keyword => `- ${keyword}`).join('\n');
      updatedResume += newSkillsSection;
    }
    
    setResumeText(updatedResume);
    setSelectedKeywords([]);
    setActiveTab('upload');
  };

  const getScoreColor = (score) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreBg = (score) => {
    if (score >= 80) return 'bg-green-100';
    if (score >= 60) return 'bg-yellow-100';
    return 'bg-red-100';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 ">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-4">

            
            <Target className="h-8 w-8 text-accent" />
            <h1 className="text-4xl font-bold text-gray-900">CareerAlign – Your ATS Resume Optimizer</h1>
          </div>
          <p className="text-xl text-gray-600">The Smarter ATS Resume Optimizer for Your Dream Career</p>
        </div>

        {/* Navigation Tabs */}
        <div className="bg-white rounded-lg shadow-sm mb-6 p-1">
          <div className="flex space-x-1">
            <button
              onClick={() => setActiveTab('upload')}
              className={`flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-md font-medium transition-colors ${
                activeTab === 'upload'
                  ? 'bg-indigo-100 text-accent'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <Upload className="h-4 w-4" />
              Upload Resume
            </button>
            <button
              onClick={() => setActiveTab('results')}
              className={`flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-md font-medium transition-colors ${
                activeTab === 'results'
                  ? 'bg-indigo-100 text-indigo-700'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <Eye className="h-4 w-4" />
              Analysis Results
            </button>
          </div>
        </div>

        {activeTab === 'upload' && (
          <div className="grid md:grid-cols-2 gap-6">
            {/* Resume Input */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center gap-2 mb-4">
                <FileText className="h-5 w-5 text-indigo-600" />
                <h2 className="text-xl font-semibold">Your Resume</h2>
              </div>
              <textarea
                value={resumeText}
                onChange={(e) => setResumeText(e.target.value)}
                placeholder="Paste your resume text here..."
                className="w-full h-64 p-3 border border-gray-300 rounded-lg resize-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
              <div className="mt-3 flex justify-between items-center">
                <button
                  onClick={() => setResumeText(sampleResume)}
                  className="text-sm text-indigo-600 hover:text-indigo-700 underline"
                >
                  Use Sample Resume
                </button>
                <span className="text-sm text-gray-500">
                  {resumeText.split(/\s+/).filter(w => w.length > 0).length} words
                </span>
              </div>
            </div>

            {/* Job Description Input */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center gap-2 mb-4">
                <Target className="h-5 w-5 text-green-600" />
                <h2 className="text-xl font-semibold">Job Description</h2>
              </div>
              <textarea
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                placeholder="Paste the job description here..."
                className="w-full h-64 p-3 border border-gray-300 rounded-lg resize-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
              <div className="mt-3">
                <button
                  onClick={() => setJobDescription(sampleJobDesc)}
                  className="text-sm text-green-600 hover:text-green-700 underline"
                >
                  Use Sample Job Description
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Analyze Button */}
        {activeTab === 'upload' && (
          <div className="text-center mt-8">
            <button
              onClick={analyzeResume}
              className=" bg-accent text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-blue-600 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center gap-2 mx-auto"
            >
              <Zap className="h-5 w-5" />
              Analyze Resume
            </button>
          </div>
        )}

        {/* Results */}
        {activeTab === 'results' && analysis && (
          <div className="space-y-6">
            {/* Overall Score */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-bold mb-4 text-center">ATS Compatibility Score</h2>
              <div className="flex justify-center mb-6">
                <div className={`text-6xl font-bold ${getScoreColor(analysis.overallScore)} ${getScoreBg(analysis.overallScore)} rounded-full w-32 h-32 flex items-center justify-center`}>
                  {analysis.overallScore}%
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <div className="text-2xl font-bold text-blue-600">{analysis.keywordScore}%</div>
                  <div className="text-sm text-gray-600">Keyword Match</div>
                </div>
                <div className="text-center p-4 bg-purple-50 rounded-lg">
                  <div className="text-2xl font-bold text-purple-600">{analysis.formatScore}%</div>
                  <div className="text-sm text-gray-600">Format Score</div>
                </div>
              </div>
            </div>

            {/* Enhanced Keyword Analysis */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl shadow-lg p-6">
                <div className="flex items-center gap-2 mb-4">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  <h3 className="text-lg font-semibold">Matched Keywords ({analysis.matchedKeywords.length})</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {analysis.matchedKeywords.slice(0, 15).map((keyword, index) => (
                    <span key={index} className="bg-green-100 text-green-800 px-2 py-1 rounded text-sm">
                      {keyword}
                    </span>
                  ))}
                  {analysis.matchedKeywords.length > 15 && (
                    <span className="text-gray-500 text-sm">+{analysis.matchedKeywords.length - 15} more</span>
                  )}
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <XCircle className="h-5 w-5 text-red-600" />
                    <h3 className="text-lg font-semibold">Missing Keywords ({analysis.missingKeywords.length})</h3>
                  </div>
                  {selectedKeywords.length > 0 && (
                    <button
                      onClick={addKeywordsToResume}
                      className="bg-blue-600 text-white px-3 py-1 rounded-md text-sm font-medium hover:bg-blue-700 transition-colors flex items-center gap-1"
                    >
                      <Plus className="h-4 w-4" />
                      Add {selectedKeywords.length}
                    </button>
                  )}
                </div>
                <div className="flex flex-wrap gap-2 mb-4">
                  {(showAllKeywords ? analysis.missingKeywords : analysis.missingKeywords.slice(0, 15)).map((keyword, index) => (
                    <div key={index} className="flex items-center">
                      <input
                        type="checkbox"
                        id={`keyword-${index}`}
                        checked={selectedKeywords.includes(keyword)}
                        onChange={() => toggleKeywordSelection(keyword)}
                        className="mr-1"
                      />
                      <label 
                        htmlFor={`keyword-${index}`}
                        className={`px-2 py-1 rounded text-sm cursor-pointer ${
                          selectedKeywords.includes(keyword)
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-red-100 text-red-800 hover:bg-red-200'
                        }`}
                      >
                        {keyword}
                      </label>
                    </div>
                  ))}
                </div>
                {!showAllKeywords && analysis.missingKeywords.length > 15 && (
                  <button
                    onClick={() => setShowAllKeywords(true)}
                    className="text-sm text-blue-600 hover:text-blue-700 underline"
                  >
                    Show All {analysis.missingKeywords.length} Keywords
                  </button>
                )}
              </div>
            </div>

            {/* Keyword Suggestions */}
            {selectedKeywords.length > 0 && (
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <Target className="h-5 w-5 text-blue-600" />
                  How to Add Selected Keywords
                </h3>
                <div className="space-y-4">
                  {selectedKeywords.map((keyword, index) => (
                    <div key={index} className="border-l-4 border-blue-400 pl-4">
                      <h4 className="font-medium text-blue-800 mb-2">{keyword}</h4>
                      <div className="space-y-2">
                        {keywordSuggestions[keyword]?.map((suggestion, suggIndex) => (
                          <div key={suggIndex} className="flex items-center justify-between bg-gray-50 p-2 rounded">
                            <span className="text-sm text-gray-700">{suggestion}</span>
                            <button
                              onClick={() => copyToClipboard(suggestion)}
                              className="text-blue-600 hover:text-blue-800 p-1"
                              title="Copy suggestion"
                            >
                              {copiedKeyword === suggestion ? (
                                <Check className="h-4 w-4" />
                              ) : (
                                <Copy className="h-4 w-4" />
                              )}
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Format Checks */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-semibold mb-4">ATS Format Checks</h3>
              <div className="space-y-3">
                {analysis.formatChecks.map((check, index) => (
                  <div key={index} className="flex items-center gap-3">
                    {check.passed ? (
                      <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0" />
                    ) : (
                      <XCircle className="h-5 w-5 text-red-600 flex-shrink-0" />
                    )}
                    <div>
                      <div className="font-medium">{check.name}</div>
                      <div className="text-sm text-gray-600">{check.description}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* General Suggestions */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center gap-2 mb-4">
                <AlertTriangle className="h-5 w-5 text-yellow-600" />
                <h3 className="text-lg font-semibold">Optimization Suggestions</h3>
              </div>
              <div className="space-y-4">
                {analysis.suggestions.map((suggestion, index) => (
                  <div key={index} className={`p-4 rounded-lg border-l-4 ${
                    suggestion.type === 'success' 
                      ? 'bg-green-50 border-green-400' 
                      : 'bg-yellow-50 border-yellow-400'
                  }`}>
                    <div className={`font-medium ${
                      suggestion.type === 'success' 
                        ? 'text-green-800' 
                        : 'text-yellow-800'
                    }`}>
                      {suggestion.title}
                    </div>
                    <div className={`text-sm mt-1 ${
                      suggestion.type === 'success' 
                        ? 'text-green-700' 
                        : 'text-yellow-700'
                    }`}>
                      {suggestion.description}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="text-center">
              <button
                onClick={() => {
                  setActiveTab('upload');
                  setShowAllKeywords(false);
                  setSelectedKeywords([]);
                }}
                className="bg-indigo-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-indigo-700 transition-colors"
              >
                Optimize Again
              </button>
            </div>
          </div>
        )}

        {!analysis && activeTab === 'results' && (
          <div className="text-center py-12">
            <FileText className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-500 mt-4">No Analysis Yet</h3>
            <p className="text-gray-400">Upload your resume and run an analysis to see results</p>
          </div>
        )}
      </div>
      
    </div>
  );
};

export default ATSResumeOptimizer;