import { Container, IconButton, TextField, Button } from '@mui/material'
import { ArrowBack as ArrowBackIcon, Add as AddIcon, Close as CloseIcon } from '@mui/icons-material'
import { useNavigate } from 'react-router-dom'
import { styled } from '@mui/material/styles'
import { useCreateRecipe } from '../../hooks/api/mutations/useCreateRecipe'
import { useForm, Controller } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import { CreateRecipeDTO } from '../../types/api'

const validationSchema: yup.ObjectSchema<CreateRecipeDTO> = yup.object({
  name: yup.string().required('Recipe name is required').defined(),
  info: yup.string().required('Introduction text is required').defined(),
  ingredients: yup.array()
    .of(yup.string().defined())
    .min(1, 'At least one ingredient is required')
    .required('Ingredients are required')
    .defined(),
  description: yup.string().required('Recipe instructions are required').defined(),
  duration: yup.number()
    .typeError('Duration must be a number')
    .required('Duration is required')
    .min(1, 'Duration must be at least 1 minute')
    .defined()
})

const Styled = {
  TextField: styled(TextField)(({ theme }) => ({
    '& .MuiInput-underline:before': {
      borderBottomColor: '#e0e0e0',
    },
    '& .MuiInput-underline:hover:not(.Mui-disabled):before': {
      borderBottomColor: '#e0e0e0',
    },
    '& .MuiInput-underline:after': {
      borderBottomColor: theme.palette.primary.main,
    },
    '& .MuiInputBase-root': {
      fontFamily: 'Roboto',
    },
    '& .MuiInputBase-multiline': {
      maxHeight: '72px',
      overflowY: 'auto',
      '&::-webkit-scrollbar': {
        width: '4px',
      },
      '&::-webkit-scrollbar-track': {
        background: '#f1f1f1',
        borderRadius: '2px',
      },
      '&::-webkit-scrollbar-thumb': {
        background: '#888',
        borderRadius: '2px',
      },
      '&::-webkit-scrollbar-thumb:hover': {
        background: '#666',
      },
    },
  })),
  Header: styled('div')({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: '24px',
    paddingBottom: '12px',
    borderBottom: '1px solid #e0e0e0',
  }),
  TitleWrapper: styled('div')({
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
  }),
  Title: styled('h1')({
    fontSize: '24px',
    fontWeight: 600,
    margin: 0,
    color: '#333',
    '@media (min-width: 768px)': {
      fontSize: '32px',
    },
  }),
  AddButton: styled(IconButton)({
    color: 'rgb(0, 0, 255)',
    '&:hover': {
      backgroundColor: 'rgba(0, 0, 255, 0.1)',
    },
  }),
  BackButton: styled(IconButton)({
    color: 'rgb(0,0, 255)',
  }),
  Container: styled(Container)({
    marginTop: '24px',
  }),
  Form: styled('form')({
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
  }),
  Label: styled('div')({
    fontSize: '14px',
    fontWeight: 400,
    color: '#666',
    marginBottom: '4px',
  }),
  IngredientList: styled('div')({
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  }),
  IngredientInput: styled('div')({
    display: 'flex',
    gap: '12px',
    alignItems: 'flex-start',
  }),
  RemoveButton: styled(IconButton)({
    padding: '4px',
    color: '#666',
    '&:hover': {
      backgroundColor: 'rgba(0, 0, 0, 0.04)',
    },
  }),
  AddIngredientButton: styled(Button)({
    backgroundColor: 'white',
    color: '#FF00E5',
    textTransform: 'none',
    borderRadius: '20px',
    padding: '4px 16px',
    minWidth: 'auto',
    border: '1px solid #FF00E5',
    alignSelf: 'flex-start',
    '&:hover': {
      color: '#CC00B8',
      border: '1px solid #CC00B8',
    },
    '& .MuiButton-startIcon': {
      marginRight: '4px',
      marginLeft: '-4px',
    },
  }),
}

export const AddRecipePage = () => {
  const navigate = useNavigate()
  const { mutate: createRecipe } = useCreateRecipe()

  const { control, handleSubmit, formState: { errors }, watch, setValue } = useForm<CreateRecipeDTO>({
    resolver: yupResolver(validationSchema),
    defaultValues: {
      name: '',
      info: '',
      ingredients: [''],
      description: '',
      duration: 0,
    },
  })

  const ingredients = watch('ingredients')

  const handleBack = () => {
    navigate(-1)
  }

  const handleAddIngredient = () => {
    setValue('ingredients', [...ingredients, ''])
  }

  const handleRemoveIngredient = (indexToRemove: number) => {
    const newIngredients = ingredients.filter((_, index) => index !== indexToRemove)
    setValue('ingredients', newIngredients.length ? newIngredients : [''])
  }

  const onSubmit = (data: CreateRecipeDTO) => {
    createRecipe(data, {
      onSuccess: () => {
        navigate('/')
      },
    })
  }

  return (
    <Styled.Container>
      <Styled.Header>
        <Styled.TitleWrapper>
          <Styled.BackButton
            onClick={handleBack}
            aria-label="go back"
          >
            <ArrowBackIcon />
          </Styled.BackButton>
          <Styled.Title>Add recipe</Styled.Title>
        </Styled.TitleWrapper>
        <Styled.AddButton
          onClick={handleSubmit(onSubmit)}
          aria-label="add recipe"
          size="large"
        >
          <AddIcon />
        </Styled.AddButton>
      </Styled.Header>

      <Styled.Form onSubmit={handleSubmit(onSubmit)}>
        <div>
          <Styled.Label>Recipe name</Styled.Label>
          <Controller
            name="name"
            control={control}
            render={({ field }) => (
              <Styled.TextField
                {...field}
                variant="standard"
                fullWidth
                error={!!errors.name}
                helperText={errors.name?.message}
                placeholder="Chocolate 'nutella' with orange"
              />
            )}
          />
        </div>

        <div>
          <Styled.Label>Introduction text</Styled.Label>
          <Controller
            name="info"
            control={control}
            render={({ field }) => (
              <Styled.TextField
                {...field}
                variant="standard"
                placeholder="Intro text"
                fullWidth
                multiline
                minRows={1}
                maxRows={3}
                error={!!errors.info}
                helperText={errors.info?.message}
              />
            )}
          />
        </div>

        <div>
          <Styled.Label>Ingredients</Styled.Label>
          <Styled.IngredientList>
            {ingredients.map((_, index) => (
              <Controller
                key={index}
                name={`ingredients.${index}`}
                control={control}
                render={({ field }) => (
                  <Styled.IngredientInput>
                    <>
                      <Styled.TextField
                        {...field}
                        variant="standard"
                        fullWidth
                        error={!!errors.ingredients?.[index]}
                        helperText={errors.ingredients?.[index]?.message}
                        placeholder="260g chocolate"
                      />
                      {ingredients.length > 1 && (
                        <Styled.RemoveButton
                          onClick={() => handleRemoveIngredient(index)}
                          aria-label="remove ingredient"
                          size="small"
                        >
                          <CloseIcon fontSize="small" />
                        </Styled.RemoveButton>
                      )}
                    </>
                  </Styled.IngredientInput>
                )}
              />
            ))}
            <Styled.AddIngredientButton
              onClick={handleAddIngredient}
              startIcon={<AddIcon fontSize="small" />}
            >
              Přidat
            </Styled.AddIngredientButton>
          </Styled.IngredientList>
        </div>

        <div>
          <Styled.Label>Instructions</Styled.Label>
          <Controller
            name="description"
            control={control}
            render={({ field }) => (
              <Styled.TextField
                {...field}
                variant="standard"
                fullWidth
                multiline
                placeholder="Postup"
                minRows={1}
                maxRows={3}
                error={!!errors.description}
                helperText={errors.description?.message}
              />
            )}
          />
        </div>

        <div>
          <Styled.Label>Time (minutes)</Styled.Label>
          <Controller
            name="duration"
            control={control}
            render={({ field }) => (
              <Styled.TextField
                {...field}
                variant="standard"
                type="number"
                fullWidth
                error={!!errors.duration}
                helperText={errors.duration?.message}
              />
            )}
          />
        </div>
      </Styled.Form>
    </Styled.Container>
  )
}
