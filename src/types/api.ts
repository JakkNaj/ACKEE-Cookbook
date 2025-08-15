export interface Recipe {
  id: string
  name: string
  description: string
  duration: number
  ingredients: string[]
  info: string
  score: number
}

export type CreateRecipeDTO = Omit<Recipe, 'id' | 'score'>

export type UpdateRecipeDTO = Partial<CreateRecipeDTO> & {
  id: string
}
