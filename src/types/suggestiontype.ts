
export interface Suggestionres {
  id: number;
  name: string;
  category: string;
  image: string;
  url: string;
}

export interface SuggestiontypeResponse {
  suggestion: Suggestionres[];
}