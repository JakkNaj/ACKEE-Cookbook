import { useQuery } from '@tanstack/react-query'
import { endpoints } from '../../../api/endpoints'
import type { Recipe } from '../../../types/api'

export const RECIPES_QUERY_KEY = ['recipes'] as const;

export const useGetRecipes = () => {
  return useQuery<Recipe[]>({
    queryKey: RECIPES_QUERY_KEY,
    queryFn: async () => {
      const { data } = await endpoints.recipes.getAll()
      return [
        {
          id: 'mock-1',
          name: 'Spaghetti Carbonara with Fresh Parmesan and Crispy Pancetta',
          description: 'Classic Italian pasta dish with eggs, cheese, pancetta, and black pepper.',
          duration: 30,
          ingredients: [
            '400g spaghetti',
            '200g pancetta',
            '4 large eggs',
            '100g Pecorino Romano',
            'Black pepper'
          ],
          info: 'Traditional Roman recipe',
          score: 15 // 3 stars (score is out of 25)
        },
        {
          id: 'mock-2',
          name: 'Spaghetti Carbonara 02',
          description: 'Classic Italian pasta dish with eggs, cheese, pancetta, and black pepper.',
          duration: 30,
          ingredients: [
            '400g spaghetti',
            '200g pancetta',
            '4 large eggs',
            '100g Pecorino Romano',
            'Black pepper'
          ],
          info: 'Traditional Roman recipe',
          score: 5 // 1 stars (score is out of 25)
        },
        ...(data || [])
      ]
    },
  })
}
