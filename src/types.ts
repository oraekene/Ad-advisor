export interface Simulation {
  id: string;
  business_name: string;
  product_price: number;
  margin: number;
  conversion_rate: number;
  creator_name: string;
  audience_size: number;
  demographics: string;
  engagement_rate: number;
  predicted_low_price: number;
  predicted_med_price: number;
  predicted_high_price: number;
  actual_spend?: number;
  actual_revenue?: number;
  raw_simulation_log?: string;
  created_at: string;
}

export interface Persona {
  id: string;
  age: number;
  interests: string[];
  income_level: 'low' | 'medium' | 'high';
  likelihood_to_buy: number; // 0 to 1
  vals_segment: 'Innovator' | 'Thinker' | 'Believer' | 'Achiever' | 'Striver' | 'Experiencer' | 'Maker' | 'Survivor';
  ocean_traits: {
    openness: number;
    conscientiousness: number;
    extraversion: number;
    agreeableness: number;
    neuroticism: number;
  };
  social_proof_sensitivity: number; // 0 to 1
  risk_aversion: number; // 0 to 1
  decision_style: 'Rational' | 'Emotional' | 'Impulsive';
  brand_loyalty: number; // 0 to 1
}
