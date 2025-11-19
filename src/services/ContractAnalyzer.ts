import Anthropic from '@anthropic-ai/sdk';
import * as pdfParse from 'pdf-parse';

export interface AnalysisResult {
  fileName: string;
  timestamp: number;
  summary: string;
  keyTerms: Array<{
    term: string;
    description: string;
  }>;
  riskAssessment: {
    overallRisk: 'Low' | 'Medium' | 'High';
    risks: Array<{
      category: string;
      severity: 'Low' | 'Medium' | 'High';
      description: string;
      recommendation: string;
    }>;
  };
  clauses: Array<{
    title: string;
    analysis: string;
    concerns?: string;
  }>;
  recommendations: string[];
}

export class ContractAnalyzer {
  private anthropic: Anthropic | null = null;

  constructor(private store: any) {
    this.initializeClient();
  }

  private initializeClient(): void {
    const apiKey = this.store.get('apiKey', '');
    if (apiKey) {
      this.anthropic = new Anthropic({
        apiKey: apiKey
      });
    }
  }

  async analyzeContract(fileBuffer: Buffer, fileName: string): Promise<AnalysisResult> {
    if (!this.anthropic) {
      throw new Error('API key not configured. Please set your Anthropic API key in settings.');
    }

    // Extract text from document
    const text = await this.extractText(fileBuffer, fileName);

    if (!text || text.trim().length === 0) {
      throw new Error('No text could be extracted from the document.');
    }

    // Analyze with Claude
    const analysis = await this.performAIAnalysis(text, fileName);

    return {
      fileName,
      timestamp: Date.now(),
      ...analysis
    };
  }

  private async extractText(buffer: Buffer, fileName: string): Promise<string> {
    const extension = fileName.split('.').pop()?.toLowerCase();

    if (extension === 'pdf') {
      const data = await pdfParse(buffer);
      return data.text;
    } else if (extension === 'txt') {
      return buffer.toString('utf-8');
    } else {
      // For other formats, try to read as text
      return buffer.toString('utf-8');
    }
  }

  private async performAIAnalysis(text: string, fileName: string): Promise<Omit<AnalysisResult, 'fileName' | 'timestamp'>> {
    const prompt = `You are an expert contract analyst. Analyze the following contract and provide a comprehensive analysis in JSON format.

Contract content:
${text.substring(0, 100000)}

Please analyze this contract and return a JSON object with the following structure:
{
  "summary": "A concise 2-3 sentence summary of the contract",
  "keyTerms": [
    {"term": "Term name", "description": "What this term means in the contract"}
  ],
  "riskAssessment": {
    "overallRisk": "Low|Medium|High",
    "risks": [
      {
        "category": "Category of risk",
        "severity": "Low|Medium|High",
        "description": "Description of the risk",
        "recommendation": "How to mitigate this risk"
      }
    ]
  },
  "clauses": [
    {
      "title": "Clause title",
      "analysis": "Analysis of what this clause means",
      "concerns": "Any concerns or red flags (optional)"
    }
  ],
  "recommendations": [
    "List of actionable recommendations"
  ]
}

Focus on:
- Payment terms and conditions
- Termination clauses
- Liability and indemnification
- Intellectual property rights
- Confidentiality obligations
- Dispute resolution
- Any unusual or concerning provisions`;

    try {
      const message = await this.anthropic!.messages.create({
        model: 'claude-3-5-sonnet-20241022',
        max_tokens: 4096,
        messages: [{
          role: 'user',
          content: prompt
        }]
      });

      const content = message.content[0];
      if (content.type === 'text') {
        // Extract JSON from the response
        const jsonMatch = content.text.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          return JSON.parse(jsonMatch[0]);
        }
      }

      throw new Error('Failed to parse AI response');
    } catch (error: any) {
      console.error('AI Analysis error:', error);

      // Return a fallback analysis
      return {
        summary: `Analysis of ${fileName}. Unable to complete full AI analysis: ${error.message}`,
        keyTerms: [{
          term: 'Analysis Error',
          description: 'The AI analysis could not be completed. Please check your API key and try again.'
        }],
        riskAssessment: {
          overallRisk: 'Medium',
          risks: [{
            category: 'Analysis',
            severity: 'Medium',
            description: 'Unable to complete risk assessment',
            recommendation: 'Please verify API configuration and try again'
          }]
        },
        clauses: [{
          title: 'Error',
          analysis: 'Full clause analysis unavailable',
          concerns: error.message
        }],
        recommendations: [
          'Verify your Anthropic API key in settings',
          'Check internet connection',
          'Ensure the document contains readable text'
        ]
      };
    }
  }
}
