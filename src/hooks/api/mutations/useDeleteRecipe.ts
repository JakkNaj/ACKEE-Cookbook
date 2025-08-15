import { useMutation, useQueryClient } from '@tanstack/react-query'
import { endpoints } from '../../../api/endpoints'
import { RECIPES_QUERY_KEY } from '../queries/useGetRecipes'

export const useDeleteRecipe = () => {
  const queryClient = useQueryClient()

  return useMutation<void, Error, string>({
    mutationFn: async (id) => {
      await endpoints.recipes.delete(id)
    },
    onSuccess: (_, deletedId) => {
      queryClient.invalidateQueries({ queryKey: RECIPES_QUERY_KEY })
      queryClient.removeQueries({ queryKey: [...RECIPES_QUERY_KEY, deletedId] })
    },
  })
}
