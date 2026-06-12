import type { Todo } from "@/types/todo";
import { Text, TouchableOpacity, View } from "react-native";
import { PriorityBadge } from "./PriorityBadge";

interface Props {
    todo: Todo;
    onToggle: () => void;
    onEdit: () => void;
    onDelete: () => void;
}

const priorityAccent: Record<string, string> = {
    low: "bg-emerald-500",
    medium: "bg-amber-500",
    high: "bg-rose-500",
};

export function TodoItem({ todo, onToggle, onEdit, onDelete }: Props) {
    return (
        <View className="mx-5 mb-3 bg-zinc-900 rounded-2xl overflow-hidden flex-row">
            {/* Priority accent strip */}
            <View className={`w-1 ${priorityAccent[todo.priority]}`} />

            <TouchableOpacity
                onPress={onEdit}
                activeOpacity={0.75}
                className="flex-1 p-4"
            >
                <View className="flex-row items-start gap-3">
                    {/* Checkbox */}
                    <TouchableOpacity
                        onPress={onToggle}
                        activeOpacity={0.7}
                        className={`w-6 h-6 rounded-full border-2 mt-0.5 items-center justify-center flex-shrink-0 ${todo.completed ? "bg-indigo-600 border-indigo-600" : "border-zinc-600"
                            }`}
                    >
                        {todo.completed && (
                            <Text className="text-white text-xs font-bold">✓</Text>
                        )}
                    </TouchableOpacity>

                    {/* Content */}
                    <View className="flex-1">
                        <Text
                            className={`text-base font-semibold ${todo.completed ? "line-through text-zinc-500" : "text-white"
                                }`}
                            numberOfLines={2}
                        >
                            {todo.title}
                        </Text>

                        {todo.description ? (
                            <Text style={{ color: '#d4d4d8' }} className="text-sm mt-1" numberOfLines={2}>
                                {todo.description}
                            </Text>
                        ) : null}

                        <View className="flex-row items-center gap-2 mt-2 flex-wrap">
                            <PriorityBadge priority={todo.priority} />
                            {todo.dueDate ? (
                                <Text className="text-xs text-zinc-400">📅 {todo.dueDate}</Text>
                            ) : null}
                        </View>
                    </View>

                    {/* Delete */}
                    <TouchableOpacity
                        onPress={onDelete}
                        activeOpacity={0.7}
                        className="w-7 h-7 rounded-xl bg-zinc-800 items-center justify-center flex-shrink-0"
                    >
                        <Text className="text-zinc-400 text-xs">✕</Text>
                    </TouchableOpacity>
                </View>
            </TouchableOpacity>
        </View>
    );
}
