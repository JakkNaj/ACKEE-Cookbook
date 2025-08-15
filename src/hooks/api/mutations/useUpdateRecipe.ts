import { useMutation, useQueryClient } from '@tanstack/react-query'
import { endpoints } from '../../../api/endpoints'
import type { Recipe, UpdateRecipeDTO } from '../../../types/api'
import { RECIPES_QUERY_KEY } from '../queries/useGetRecipes'

export const useUpdateRecipe = () => {
  const queryClient = useQueryClient()

  return useMutation<Recipe, Error, UpdateRecipeDTO>({
    mutationFn: async ({ id, ...recipe }) => {
      const { data } = await endpoints.recipes.update(id, recipe)
      return data
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: RECIPES_QUERY_KEY })
      queryClient.invalidateQueries({ queryKey: [...RECIPES_QUERY_KEY, variables.id] })
    },
  })
}
