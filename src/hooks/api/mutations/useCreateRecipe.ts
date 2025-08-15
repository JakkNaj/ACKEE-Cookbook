import { useMutation, useQueryClient } from '@tanstack/react-query'
import { endpoints } from '../../../api/endpoints'
import type { CreateRecipeDTO, Recipe } from '../../../types/api'
import { RECIPES_QUERY_KEY } from '../queries/useGetRecipes'

export const useCreateRecipe = () => {
  const queryClient = useQueryClient()

  return useMutation<Recipe, Error, CreateRecipeDTO>({
    mutationFn: async (recipe) => {
      const { data } = await endpoints.recipes.create(recipe)
      return data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: RECIPES_QUERY_KEY })
    },
  })
}
