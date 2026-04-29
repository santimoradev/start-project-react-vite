import { createTheme, type MantineColorsTuple } from '@mantine/core'

const primary: MantineColorsTuple = [
  '#e9f3ff',
  '#d4e3fb',
  '#a6c4f3',
  '#76a3ed',
  '#4f87e8',
  '#3776e6',
  '#296de5',
  '#1c5ccc',
  '#1252b8',
  '#0046a2',
]

export const theme = createTheme({
  colors: {
    primary,
  },
  components: {
    Modal: {
      classNames: {
        header: '!bg-gray-50 border-b border-solid border-gray-200',
        body: '!pt-4',
        title: '!font-semibold text-gray-700',
      },
    },
  },
})
