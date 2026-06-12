import { FilterBar } from "@/components/FilterBar";
import { TodoItem } from "@/components/TodoItem";
import { TodoModal } from "@/components/TodoModal";
import { useTodos } from "@/hooks/useTodos";
import type { Todo } from "@/types/todo";
import { useState } from "react";
import {
  Alert,
  FlatList,
  SafeAreaView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function Index() {
  const { todos, filter, setFilter, counts, addTodo, updateTodo, deleteTodo, toggleTodo } =
    useTodos();

  const [modalVisible, setModalVisible] = useState(false);
  const [editingTodo, setEditingTodo] = useState<Todo | null>(null);

  function handleOpenAdd() {
    setEditingTodo(null);
    setModalVisible(true);
  }

  function handleOpenEdit(todo: Todo) {
    setEditingTodo(todo);
    setModalVisible(true);
  }

  function handleDelete(todo: Todo) {
    Alert.alert(
      "Delete Todo",
      `Are you sure you want to delete "${todo.title}"?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => deleteTodo(todo.id),
        },
      ]
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-zinc-950">
      {/* Header */}
      <View className="px-5 pt-6 pb-3 flex-row items-center justify-between">
        <View>
          <Text className="text-3xl font-bold text-zinc-100 tracking-tight">
            My Todos
          </Text>
          <Text className="text-sm text-zinc-400 mt-1">
            {counts.active} task{counts.active !== 1 ? "s" : ""} remaining
          </Text>
        </View>

        {/* Add button */}
        <TouchableOpacity
          onPress={handleOpenAdd}
          activeOpacity={0.75}
          className="w-11 h-11 bg-indigo-600 rounded-2xl items-center justify-center"
        >
          <Text className="text-white text-2xl leading-none">+</Text>
        </TouchableOpacity>
      </View>

      {/* Filter bar */}
      <FilterBar filter={filter} counts={counts} onFilterChange={setFilter} />

      {/* Todo list */}
      <FlatList
        data={todos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TodoItem
            todo={item}
            onToggle={() => toggleTodo(item.id)}
            onEdit={() => handleOpenEdit(item)}
            onDelete={() => handleDelete(item)}
          />
        )}
        contentContainerStyle={{ paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View className="flex-1 items-center justify-center pt-24">
            <Text className="text-5xl mb-4">✓</Text>
            <Text className="text-lg font-semibold text-zinc-200">
              {filter === "completed" ? "No completed todos" : "All clear!"}
            </Text>
            {filter === "all" && (
              <Text className="text-sm text-zinc-500 mt-1">Tap + to add your first task</Text>
            )}
          </View>
        }
      />

      {/* Add/Edit Modal */}
      <TodoModal
        visible={modalVisible}
        editingTodo={editingTodo}
        onClose={() => setModalVisible(false)}
        onSubmit={(values) => {
          if (editingTodo) {
            updateTodo(editingTodo.id, values);
          } else {
            addTodo(values);
          }
        }}
      />
    </SafeAreaView>
  );
}
