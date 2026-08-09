export type CriterionResult = {
  pass: boolean;
  confidence: number;
  reasoning: string;
};

export type ValidationResult = {
  overall_pass: boolean;
  overall_confidence: number;
  criteria: {
    intent_alignment: CriterionResult;
    coherence_and_grammar: CriterionResult;
    core_information_preserved: CriterionResult;
    meaningful_change: CriterionResult;
  };
  summary: string;
};
