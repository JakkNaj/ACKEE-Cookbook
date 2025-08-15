import { useQuery } from '@tanstack/react-query'
import { endpoints } from '../../../api/endpoints'
import type { Recipe } from '../../../types/api'
import { RECIPES_QUERY_KEY } from './useGetRecipes'

export const useGetRecipeDetail = (id: string) => {
  return useQuery<Recipe>({
    queryKey: [...RECIPES_QUERY_KEY, 'detail', id],
    queryFn: async () => {
      try {
        const { data } = await endpoints.recipes.getAllDetails()
        const recipe = data.find(recipe => recipe.id === id)
        
        if (!recipe) {
          throw new Error('Recipe not found')
        }
        
        return recipe
      } catch (error) {
        console.error('Error fetching recipe:', error)
        throw error
      }
    },
    enabled: !!id,
    retry: false,
  })
}
