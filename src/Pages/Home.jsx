import React, { useState } from 'react'

function Home() {

    const formatCoverLetterContent = (text) => {
        if (!text) return null;

        const sections = text
            .split(/\n{2,}/)
            .map((section) => section.trim())
            .filter(Boolean);

        return sections.map((section, index) => {
            const lines = section.split('\n').map((line) => line.trim()).filter(Boolean);

            if (lines[0]?.includes('================')) {
                const heading = lines[1] || 'Generated Content';
                const body = lines.slice(2).join('\n');
                const sectionColors = {
                    'TAILORED COVER LETTER': 'from-indigo-600 to-purple-600',
                    'UPDATED RESUME CONTENT': 'from-emerald-600 to-teal-600',
                    'KEYWORD MATCH ANALYSIS': 'from-amber-500 to-orange-500',
                    'ATS SCORE ESTIMATE': 'from-rose-500 to-pink-600'
                };

                return (
                    <div key={index} className="mb-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                        <div className={`bg-gradient-to-r ${sectionColors[heading] || 'from-slate-700 to-slate-800'} px-5 py-3`}>
                            <h5 className="text-lg font-semibold text-white">{heading}</h5>
                        </div>
                        <div className="p-5">
                            {body ? <pre className="whitespace-pre-wrap font-sans text-sm leading-7 text-slate-700">{body}</pre> : null}
                        </div>
                    </div>
                );
            }

            return (
                <div key={index} className="mb-4 rounded-xl border border-slate-200 bg-slate-50 p-4">
                    <pre className="whitespace-pre-wrap font-sans text-sm leading-7 text-slate-700">{section}</pre>
                </div>
            );
        });
    };

    const [formData, setFormData] = useState({
        companyName: '',
        level: 'Fresher',
        tone: 'Formal',
        jobDescription: '',
        currentResume: ''
    })
    const [coverLetter, setCoverLetter] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);


    const generateCoverLetter = async () => {
        setLoading(true);
        const prompt = `
You are an expert Resume Writer, ATS Specialist, and Career Coach.

Analyze the information below and generate a complete response.

Inputs:

Company Name: ${formData.companyName}

Experience Level: ${formData.level}

Job Description:
${formData.jobDescription}

Current Resume:
${formData.currentResume}

Preferred Tone:
${formData.tone}

Instructions:

1. Tailored Cover Letter
- Write a professional cover letter addressed to the hiring team at ${formData.companyName}.
- Use the tone: ${formData.tone}.
- Highlight relevant skills, projects, achievements, and experiences based on the job description.
- If the candidate is a fresher, focus on academic projects, internships, technical skills, and learning ability.
- If the candidate is experienced, emphasize work experience and achievements.
- Keep the cover letter concise, professional, and ATS-friendly.

2. Updated Resume Content
- Create an optimized professional summary.
- Suggest ATS-friendly resume bullet points.
- Suggest technical skills relevant to the job description.
- Improve wording for better recruiter impact.
- Focus on measurable achievements wherever possible.

3. Keyword Match Analysis
- Extract the most important keywords from the job description.
- Compare them with the provided resume.
- List:
  a) Keywords Found
  b) Missing Keywords
  c) Recommended Keywords to Add

4. ATS Score Estimate
- Give an ATS match score between 0 and 100.
- Explain the score briefly.
- Mention strengths.
- Mention weaknesses.
- Suggest improvements that can increase the ATS score.

Output Format:

=========================
TAILORED COVER LETTER
=========================

[Cover Letter]

=========================
UPDATED RESUME CONTENT
=========================

Professional Summary:
...

Suggested Experience Points:
• ...
• ...

Suggested Skills:
• ...

=========================
KEYWORD MATCH ANALYSIS
=========================

Keywords Found:
• ...

Missing Keywords:
• ...

Recommended Keywords:
• ...

=========================
ATS SCORE ESTIMATE
=========================

ATS Score: XX/100

Reasoning:
...

Suggestions:
• ...
• ...
• ...
`;

        console.log('Generating cover letter with the following data:', formData);
        const url = "https://router.huggingface.co/v1/chat/completions";

        try {
            const response = await fetch(
                url,
                {
                    method: "POST",
                    headers: {
                        "Authorization": `Bearer ${import.meta.env.VITE_GEMINI_API_KEY}`,
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        model: "meta-llama/Llama-3.1-8B-Instruct",
                        messages: [
                            {
                                role: "user",
                                content: prompt
                            }
                        ],
                        max_tokens: 800,
                        temperature: 0.7
                    }),
                }
            );

            console.log("RESPONSE STATUS:", response.status);

            const data = await response.json();

            console.log("FULL RESPONSE:", data);
            const result = data.choices[0].message.content;
            setCoverLetter(result);
            console.log("GENERATED COVER LETTER:", result);
            if (result) {
                setError(null);
            }

        } catch (error) {
            console.error("Error:", error);
            setError("Failed to generate cover letter. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 px-4 py-8 text-slate-800 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-7xl">
                <div className="mb-8 rounded-3xl border border-white/10 bg-white/10 p-8 shadow-2xl backdrop-blur-md">
                    <h1 className="text-4xl font-bold text-white">Resume Builder Assistant</h1>
                    <p className="mt-2 text-lg text-slate-200">Generate a tailored cover letter, resume upgrades, keyword insights, and ATS guidance in one place.</p>
                </div>

                <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
                    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl">
                        <div className="mb-6">
                            <h2 className="text-2xl font-semibold text-slate-900">Applicant Details</h2>
                            <p className="mt-1 text-sm text-slate-500">Fill in the information below to create a strong application package.</p>
                        </div>

                        <form className="space-y-5">
                            <div>
                                <label htmlFor="CompanyName" className="mb-2 block text-sm font-medium text-slate-700">Company Name</label>
                                <input type="text" className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-200" id="CompanyName" value={formData.companyName} onChange={(e) => setFormData({ ...formData, companyName: e.target.value })} />
                                <p className="mt-2 text-sm text-slate-500">Company you are applying to.</p>
                            </div>

                            <div>
                                <label htmlFor="level" className="mb-2 block text-sm font-medium text-slate-700">Applying as a</label>
                                <select className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-200" id="level" value={formData.level} onChange={(e) => setFormData({ ...formData, level: e.target.value })}>
                                    <option value="Fresher">Fresher</option>
                                    <option value="Experienced">Experienced</option>
                                </select>
                                <p className="mt-2 text-sm text-slate-500">Choose whether you are applying as a fresher or experienced candidate.</p>
                            </div>

                            <div>
                                <label htmlFor="tone" className="mb-2 block text-sm font-medium text-slate-700">Cover Letter Tone</label>
                                <select className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-200" id="tone" value={formData.tone} onChange={(e) => setFormData({ ...formData, tone: e.target.value })}>
                                    <option value="Formal">Formal</option>
                                    <option value="InFormal">InFormal</option>
                                    <option value="Casual">Casual</option>
                                </select>
                                <p className="mt-2 text-sm text-slate-500">Select the tone that best fits the role.</p>
                            </div>

                            <div>
                                <label htmlFor="jobDescription" className="mb-2 block text-sm font-medium text-slate-700">Job Description</label>
                                <textarea rows="4" className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-200" id="jobDescription" value={formData.jobDescription} onChange={(e) => setFormData({ ...formData, jobDescription: e.target.value })} />
                                <p className="mt-2 text-sm text-slate-500">Paste the job description for the target role.</p>
                            </div>

                            <div>
                                <label htmlFor="currentResume" className="mb-2 block text-sm font-medium text-slate-700">Current Resume</label>
                                <textarea rows="4" className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-200" id="currentResume" value={formData.currentResume} onChange={(e) => setFormData({ ...formData, currentResume: e.target.value })} />
                                <p className="mt-2 text-sm text-slate-500">Paste your current resume content here.</p>
                            </div>

                            <button type="button" className="w-full rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 px-5 py-3 font-semibold text-white shadow-lg shadow-indigo-200 transition hover:from-indigo-700 hover:to-purple-700" onClick={generateCoverLetter}>Generate Cover Letter</button>
                        </form>
                    </div>

                    <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-xl">
                        <div className="mb-6">
                            <h2 className="text-2xl font-semibold text-slate-900">Generated Results</h2>
                            <p className="mt-1 text-sm text-slate-500">Your AI-generated content will appear here with organized sections and colors.</p>
                        </div>

                        {coverLetter ? (
                            <div className="max-h-[72vh] overflow-y-auto pr-2">
                                {formatCoverLetterContent(coverLetter)}
                            </div>
                        ) : (
                            <div className="flex h-64 items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white/70 text-center text-slate-500">
                                <p>Results will appear here after generation.</p>
                            </div>
                        )}
                        {
                            loading && (
                                <div className="flex items-center justify-center gap-2">
                                    <div className="h-5 w-5 animate-spin rounded-full border-2 border-indigo-600 border-t-transparent"></div>
                                    <span>Generating...↻</span>
                                </div>
                            )
                        }
                        {
                            error && (
                                <div className="mt-4 rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-red-700 shadow-sm">
                                    ❌ {error}
                                </div>
                            )
                        }
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Home
