import { GoogleGenAI } from '@google/genai';

import {
  VALIDATION_SYSTEM_PROMPT,
} from './prompts';

import type {
  ValidationResult,
} from './types';

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

const model =
  process.env.GEMINI_MODEL ??
  'gemini-3.6-flash';

const validationSchema = {
  type: 'object',
  properties: {
    overall_pass: {
      type: 'boolean',
    },

    overall_confidence: {
      type: 'number',
    },

    criteria: {
      type: 'object',
      properties: {
        intent_alignment: {
          type: 'object',
          properties: {
            pass: { type: 'boolean' },
            confidence: { type: 'number' },
            reasoning: { type: 'string' },
          },
          required: [
            'pass',
            'confidence',
            'reasoning',
          ],
        },

        coherence_and_grammar: {
          type: 'object',
          properties: {
            pass: { type: 'boolean' },
            confidence: { type: 'number' },
            reasoning: { type: 'string' },
          },
          required: [
            'pass',
            'confidence',
            'reasoning',
          ],
        },

        core_information_preserved: {
          type: 'object',
          properties: {
            pass: { type: 'boolean' },
            confidence: { type: 'number' },
            reasoning: { type: 'string' },
          },
          required: [
            'pass',
            'confidence',
            'reasoning',
          ],
        },

        meaningful_change: {
          type: 'object',
          properties: {
            pass: { type: 'boolean' },
            confidence: { type: 'number' },
            reasoning: { type: 'string' },
          },
          required: [
            'pass',
            'confidence',
            'reasoning',
          ],
        },
      },
      required: [
        'intent_alignment',
        'coherence_and_grammar',
        'core_information_preserved',
        'meaningful_change',
      ],
    },

    summary: {
      type: 'string',
    },
  },

  required: [
    'overall_pass',
    'overall_confidence',
    'criteria',
    'summary',
  ],
};

export async function judgeRewrite(input: {
  originalScript: string;
  userPrompt: string;
  modifiedScript: string;
}): Promise<ValidationResult> {
  const userPrompt = `
ORIGINAL SCRIPT:
${input.originalScript}

USER REQUEST:
${input.userPrompt}

MODIFIED SCRIPT:
${input.modifiedScript}

Evaluate the modified script according to the QA rubric.
`;

  const response =
    await ai.models.generateContent({
      model,
      contents: [
        {
          role: 'user',
          parts: [
            {
              text:
                VALIDATION_SYSTEM_PROMPT +
                '\n\n' +
                userPrompt,
            },
          ],
        },
      ],
      // SDK typings do not include the responseFormat property here; cast to any
      config: ({
        responseFormat: {
          type: 'text',
          mimeType: 'application/json',
          schema: validationSchema,
        },
      } as any),
    });

  const text =
    response.text;

  if (!text) {
    throw new Error(
      'Gemini returned an empty validation response'
    );
  }

  return JSON.parse(text) as ValidationResult;
}
