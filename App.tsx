import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function generatePortfolioContent(resumeText: string) {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Act as a senior product marketer and hiring manager. Based on this resume, generate structured content for a personal portfolio website.
    
    Resume: ${resumeText}
    
    Target Role: Business Analyst Intern / Marketing Analyst Intern.
    
    Provide the response in JSON format with the following keys:
    - hero: { headline, subheadline, cta }
    - about: { summary, strengths: [], techStack: [] }
    - projects: [{ title, problem, whyItMatters, approach, techStack: [], results, architecture }]
    - experience: [{ role, company, period, bullets: [] }]
    - skills: { analytical: [], creative: [], tools: [] }
    - achievements: []
    - seoBio: string
    - suggestions: []
    `,
    config: {
      responseMimeType: "application/json"
    }
  });

  return JSON.parse(response.text);
}
