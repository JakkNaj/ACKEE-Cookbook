import type { CreateRecipeDTO, Recipe } from '../types/api'
import { apiClient } from './axios'

export const endpoints = {
  recipes: {
    getAll: () => 
      apiClient.get<Recipe[]>('/recipes'),
    
    getAllDetails: () =>
      apiClient.get<Recipe[]>('/recipe-details'),
    
    getById: (id: string) => 
      apiClient.get<Recipe>(`/recipes/${id}`),
    
    create: (recipe: CreateRecipeDTO) => 
      apiClient.post<Recipe>('/recipes', recipe),
    
    update: (id: string, recipe: Partial<CreateRecipeDTO>) => 
      apiClient.put<Recipe>(`/recipes/${id}`, recipe),
    
    delete: (id: string) => 
      apiClient.delete(`/recipes/${id}`),
  },
}
