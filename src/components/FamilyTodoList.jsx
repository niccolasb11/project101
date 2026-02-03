import { useState } from 'react';
import {
  Box,
  Button,
  Checkbox,
  Heading,
  IconButton,
  Input,
  InputGroup,
  InputRightElement,
  Stack,
  Text,
  VStack,
} from '@chakra-ui/react';

const MOCK_TODOS = [
  { id: 't1', text: 'Sign permission slip for field trip', done: false },
  { id: 't2', text: 'Pick up farm share', done: false },
  { id: 't3', text: 'Schedule dentist for kids', done: true },
  { id: 't4', text: 'Pack snacks for soccer', done: false },
  { id: 't5', text: 'RSVP to birthday party', done: false },
];

export function FamilyTodoList() {
  const [todos, setTodos] = useState(MOCK_TODOS);
  const [input, setInput] = useState('');

  const addTodo = () => {
    if (!input.trim()) return;
    setTodos((prev) => [
      ...prev,
      { id: `t${Date.now()}`, text: input.trim(), done: false },
    ]);
    setInput('');
  };

  const toggleTodo = (id) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
    );
  };

  const removeTodo = (id) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <Box
      w={{ base: 'full', lg: '280px' }}
      flexShrink={0}
      bg="surface.base"
      borderWidth="1px"
      borderColor="border.subtle"
      borderRadius="md"
      boxShadow="soft"
      p={4}
    >
      <VStack align="stretch" spacing={4}>
        <Heading size="sm" color="text.primary" display="flex" alignItems="center" gap={2}>
          📋 Family To-Do
        </Heading>
        <InputGroup size="sm">
          <Input
            placeholder="Add a task..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && addTodo()}
          />
          <InputRightElement w="auto" pr={1}>
            <Button size="xs" colorScheme="blue" onClick={addTodo}>
              Add
            </Button>
          </InputRightElement>
        </InputGroup>
        <Stack spacing={2} maxH="280px" overflowY="auto">
          {todos.length > 0 && todos.every((t) => t.done) && (
            <Text fontSize="sm" color="text.muted">
              All done! 🎉
            </Text>
          )}
          {todos.map((todo) => (
            <Box
              key={todo.id}
              display="flex"
              alignItems="center"
              gap={2}
              py={1}
              borderBottomWidth="1px"
              borderColor="border.subtle"
              _last={{ borderBottom: 'none' }}
            >
              <Checkbox
                isChecked={todo.done}
                onChange={() => toggleTodo(todo.id)}
                colorScheme="blue"
              />
              <Text
                fontSize="sm"
                flex={1}
                textDecoration={todo.done ? 'line-through' : 'none'}
                color={todo.done ? 'text.muted' : 'text.primary'}
              >
                {todo.text}
              </Text>
              <IconButton
                aria-label="Remove"
                size="xs"
                variant="ghost"
                onClick={() => removeTodo(todo.id)}
              >
                ×
              </IconButton>
            </Box>
          ))}
        </Stack>
      </VStack>
    </Box>
  );
}
